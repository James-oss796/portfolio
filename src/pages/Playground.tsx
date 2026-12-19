import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { javascript } from '@codemirror/lang-javascript'
import { java } from '@codemirror/lang-java'
import { python } from '@codemirror/lang-python'
import { oneDark } from '@codemirror/theme-one-dark'
import { EditorView } from '@codemirror/view'
import type { Extension } from '@codemirror/state'
import { Code2, Moon, Play, Sun, Terminal } from 'lucide-react'
import { profile, projects, skills } from '../data/content'
import useTheme from '../hooks/useTheme'

type Language = 'javascript' | 'typescript' | 'python' | 'java'
type ApiRequest = { method: 'GET' | 'POST'; path: string; body: string }
type ApiResponse = { status: number; label: string; headers: Record<string, string>; data: unknown; time: number }
type PyodideRuntime = { runPythonAsync: (source: string) => Promise<unknown>; setStdout: (options: { batched: (value: string) => void }) => void }
type PyodideWindow = Window & { loadPyodide?: (options: { indexURL: string }) => Promise<PyodideRuntime>; pyodideRuntime?: PyodideRuntime }

const examples: Record<Language, string> = {
  javascript: `const project = { name: "Order Processing System", status: "In progress" };\nconsole.log("Project:", project.name);\nconsole.log("Status:", project.status);`,
  typescript: `type Project = { name: string; status: string };\nconst project: Project = {\n  name: "Order Processing System",\n  status: "In progress",\n};\nconsole.log(project);`,
  python: `project = {\n    "name": "Order Processing System",\n    "status": "In progress",\n}\nprint("Project:", project["name"])\nprint("Status:", project["status"])`,
  java: `// Representative Java example — execution unavailable\nrecord Project(String name, String status) {}\n\nvar project = new Project(\n    "Order Processing System",\n    "In progress"\n);\nSystem.out.println(project);`,
}

const languageLabels: Record<Language, string> = { javascript: 'JavaScript', typescript: 'TypeScript', python: 'Python', java: 'Java' }

function makeApiResponse(request: ApiRequest, remaining: number): ApiResponse {
  const start = performance.now()
  let status = 200
  let label = 'OK'
  let data: unknown
  const [root, collection, id] = request.path.split('/').filter(Boolean)
  if (root !== 'v1') { status = 404; label = 'Not Found'; data = { error: 'Route not found', code: 'ROUTE_NOT_FOUND' } }
  else if (collection === 'profile' && request.method === 'GET') data = { name: profile.name, role: profile.role, location: profile.location, focus: profile.focus, github: profile.github, linkedin: profile.linkedin }
  else if (collection === 'projects' && request.method === 'GET' && id) {
    const project = projects.find((item) => item.id === id)
    if (project) data = project
    else { status = 404; label = 'Not Found'; data = { error: 'Project not found', code: 'PROJECT_NOT_FOUND' } }
  } else if (collection === 'projects' && request.method === 'GET') data = projects
  else if (collection === 'skills' && request.method === 'GET') data = skills
  else if (collection === 'contact' && request.method === 'POST') {
    try {
      const body: unknown = JSON.parse(request.body)
      if (typeof body !== 'object' || body === null || !('name' in body) || !('message' in body) || typeof body.name !== 'string' || body.name.trim().length < 2 || typeof body.message !== 'string' || body.message.trim().length < 8) {
        status = 422; label = 'Unprocessable Entity'; data = { error: 'Name and a message of at least 8 characters are required.', code: 'VALIDATION_ERROR' }
      } else { status = 202; label = 'Accepted'; data = { message: 'Local simulation only. No message was sent or stored.', accepted: true } }
    } catch { status = 400; label = 'Bad Request'; data = { error: 'Request body must be valid JSON.', code: 'INVALID_JSON' } }
  } else { status = 405; label = 'Method Not Allowed'; data = { error: 'Method not allowed for this route.', code: 'METHOD_NOT_ALLOWED' } }
  const elapsed = Math.max(1, Math.round(performance.now() - start))
  const serialized = JSON.stringify(data)
  let hash = 2166136261
  for (let index = 0; index < serialized.length; index += 1) hash = Math.imul(hash ^ serialized.charCodeAt(index), 16777619)
  const etag = (hash >>> 0).toString(16)
  return { status, label, data, time: elapsed, headers: { 'Content-Type': 'application/json', 'X-Response-Time': `${elapsed}ms`, ETag: `W/"${etag}"`, 'X-RateLimit-Remaining': String(remaining) } }
}

function Sandbox({ source, language, onOutput }: { source: string; language: 'javascript' | 'typescript'; onOutput: (output: string, error: boolean) => void }) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [generation, setGeneration] = useState(0)
  const [ready, setReady] = useState(false)
  const [running, setRunning] = useState(false)
  const callback = useRef(onOutput)
  useEffect(() => { callback.current = onOutput }, [onOutput])

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow || typeof event.data !== 'object' || event.data === null) return
      if (event.data.type === 'ready') setReady(true)
      if (event.data.type === 'output') callback.current(String(event.data.value), false)
      if (event.data.type === 'error') { callback.current(String(event.data.value), true); setRunning(false) }
      if (event.data.type === 'done') { callback.current(String(event.data.value || 'Execution complete.'), false); setRunning(false) }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [generation])

  const run = useCallback(async () => {
    const target = frame.current?.contentWindow
    if (!target || !ready) { callback.current('Preparing the isolated JavaScript sandbox…', false); return }
    setRunning(true)
    let executableSource = source
    if (language === 'typescript') {
      try {
        const typescript = await import('typescript')
        executableSource = typescript.transpile(source, { target: typescript.ScriptTarget.ES2022, module: typescript.ModuleKind.None })
      } catch (error) {
        callback.current(error instanceof Error ? error.message : 'Could not compile TypeScript.', true)
        setRunning(false)
        return
      }
    }
    let finished = false
    const timeout = window.setTimeout(() => {
      if (finished) return
      finished = true; callback.current('Execution stopped after 2 seconds.', true); setRunning(false); setReady(false); setGeneration((n) => n + 1)
    }, 2000)
    const complete = (event: MessageEvent) => {
      if (event.source !== target || typeof event.data !== 'object' || event.data === null || !['done', 'error'].includes(event.data.type)) return
      if (!finished) { finished = true; window.clearTimeout(timeout); window.removeEventListener('message', complete) }
    }
    window.addEventListener('message', complete)
    target.postMessage({ type: 'execute', source: executableSource }, '*')
  }, [language, ready, source])

  const srcDoc = `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; connect-src 'none'; worker-src 'none'; form-action 'none'"><script>const send=(type,value)=>parent.postMessage({type,value},'*');addEventListener('message',async e=>{if(e.data?.type!=='execute')return;const out=[];window.fetch=()=>Promise.reject(new Error("Network is disabled in this sandbox"));window.XMLHttpRequest=undefined;window.WebSocket=undefined;window.Worker=undefined;const fmt=v=>{try{return typeof v==='string'?v:JSON.stringify(v)}catch{return String(v)}};const old={log:console.log,info:console.info,warn:console.warn,error:console.error};for(const k of Object.keys(old))console[k]=(...a)=>{out.push(a.map(fmt).join(' '));send('output',out.join('\\n'))};try{await (new Function('"use strict";return (async()=>{'+e.data.source+'\\n})()'))();send('done',out.join('\\n')||'Execution complete.')}catch(err){send('error',String(err?.stack||err))}finally{for(const k of Object.keys(old))console[k]=old[k]}});send('ready','')</script>`
  return <><iframe key={generation} ref={frame} title="Isolated code execution sandbox" className="sandbox-frame" sandbox="allow-scripts" srcDoc={srcDoc} onLoad={() => { /* Ready signal is sent by the isolated frame. */ }}/><button className="button button-primary run-button" type="button" disabled={running} onClick={run}><Play size={15}/> {running ? 'Running…' : 'Run code'}</button></>
}

function Playground() {
  const { theme } = useTheme()
  const [tab, setTab] = useState<'editor' | 'api'>('api')
  const [language, setLanguage] = useState<Language>('javascript')
  const [editorTheme, setEditorTheme] = useState<'light' | 'dark'>(theme)
  const [synced, setSynced] = useState(true)
  const [code, setCode] = useState<Record<Language, string>>(() => {
    const entries = {} as Record<Language, string>
    for (const lang of Object.keys(examples) as Language[]) {
      try { entries[lang] = localStorage.getItem(`jb-playground-${lang}`) ?? examples[lang] } catch { entries[lang] = examples[lang] }
    }
    return entries
  })
  const [output, setOutput] = useState('Run an example to inspect its output.')
  const [runningPython, setRunningPython] = useState(false)
  const [apiRequest, setApiRequest] = useState<ApiRequest>({ method: 'GET', path: '/v1/projects', body: '{\n  "name": "James",\n  "message": "I would like to discuss a collaboration."\n}' })
  const [apiResponse, setApiResponse] = useState<ApiResponse | null>(null)
  const [rateLimitRemaining, setRateLimitRemaining] = useState(60)
  const [snippetMessage, setSnippetMessage] = useState('')

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => { if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { event.preventDefault(); document.querySelector<HTMLButtonElement>('.run-button')?.click() } }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const activeEditorTheme = synced ? theme : editorTheme
  const extensions = useMemo<Extension[]>(() => {
    const languageExtension = language === 'javascript' ? javascript() : language === 'typescript' ? javascript({ typescript: true }) : language === 'python' ? python() : java()
    const light = EditorView.theme({ '&': { color: '#29251f', backgroundColor: '#fffdfa' }, '.cm-gutters': { color: '#827a6e', backgroundColor: '#f2efe8', border: 'none' }, '.cm-activeLine': { backgroundColor: '#f7f2e8' }, '.cm-activeLineGutter': { backgroundColor: '#eee8db' }, '.cm-cursor': { borderLeftColor: 'var(--accent-primary)' }, '&.cm-focused': { outline: '2px solid var(--accent-primary)' } }, { dark: false })
    return [languageExtension, activeEditorTheme === 'dark' ? oneDark : light, EditorView.lineWrapping]
  }, [language, activeEditorTheme])

  const changeCode = (value: string) => {
    setCode((current) => ({ ...current, [language]: value }))
    try { localStorage.setItem(`jb-playground-${language}`, value) } catch { setSnippetMessage('Browser storage is unavailable; editor changes will last only for this visit.') }
  }

  async function runPython() {
    setRunningPython(true); setOutput('Loading the Python runtime on first use…')
    try {
      const pyWindow = window as PyodideWindow
      if (!pyWindow.loadPyodide) {
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement('script'); script.src = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js'; script.onload = () => resolve(); script.onerror = () => reject(new Error('Could not load Pyodide. Check your connection and try again.')); document.body.appendChild(script)
        })
      }
      if (!pyWindow.pyodideRuntime) pyWindow.pyodideRuntime = await pyWindow.loadPyodide!({ indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/' })
      const py = pyWindow.pyodideRuntime
      if (!py) throw new Error('Python runtime did not initialise.')
      const lines: string[] = []; py.setStdout({ batched: (line) => lines.push(line) })
      const result = await py.runPythonAsync(code.python)
      setOutput(lines.join('\n') || String(result ?? 'Execution complete.'))
    } catch (error) { setOutput(error instanceof Error ? error.message : 'Python execution failed.') }
    finally { setRunningPython(false) }
  }

  function selectExample(next: Language, source: string) { setLanguage(next); setCode((current) => ({ ...current, [next]: source })); try { localStorage.setItem(`jb-playground-${next}`, source) } catch { /* Example remains available in memory. */ } setSnippetMessage('Representative example loaded into the editor.') }

  const runApi = () => {
    const remaining = Math.max(0, rateLimitRemaining - 1)
    setRateLimitRemaining(remaining)
    setApiResponse(makeApiResponse(apiRequest, remaining))
  }
  const chooseEndpoint = (path: string, method: ApiRequest['method']) => setApiRequest((current) => ({ ...current, path, method }))

  return <main className="page-main playground-page"><section className="page-hero container"><span className="eyebrow">INTERACTIVE ENGINEERING LAB</span><h1>Explore the <em>request lifecycle.</em></h1><p>Edit and run small code examples in an isolated browser sandbox, or send requests to a local mock API backed by this portfolio’s actual content.</p><div className="simulation-banner"><Terminal size={16}/> LOCAL BROWSER SIMULATIONS · NO PRODUCTION API IS CALLED</div></section>
    <section className="container playground-shell surface-solid"><div className="playground-tabs" role="tablist" aria-label="Playground tools"><button role="tab" aria-selected={tab === 'api'} onClick={() => setTab('api')}><Terminal size={16}/> API Explorer</button><button role="tab" aria-selected={tab === 'editor'} onClick={() => setTab('editor')}><Code2 size={16}/> Code Editor</button></div>
      {tab === 'api' ? <div className="api-explorer"><div className="api-presets"><span className="eyebrow">AVAILABLE ROUTES</span><button onClick={() => chooseEndpoint('/v1/profile', 'GET')}><b>GET</b> /v1/profile</button><button onClick={() => chooseEndpoint('/v1/projects', 'GET')}><b>GET</b> /v1/projects</button><button onClick={() => chooseEndpoint('/v1/projects/gwenbooks', 'GET')}><b>GET</b> /v1/projects/:id</button><button onClick={() => chooseEndpoint('/v1/skills', 'GET')}><b>GET</b> /v1/skills</button><button onClick={() => chooseEndpoint('/v1/contact', 'POST')}><b>POST</b> /v1/contact</button></div><div className="api-request"><div className="api-field-row"><label className="form-field"><span className="form-label">Method</span><select value={apiRequest.method} onChange={(event) => setApiRequest((current) => ({ ...current, method: event.target.value as ApiRequest['method'] }))}><option>GET</option><option>POST</option></select></label><label className="form-field api-path"><span className="form-label">Endpoint</span><input value={apiRequest.path} onChange={(event) => setApiRequest((current) => ({ ...current, path: event.target.value }))}/></label></div>{apiRequest.method === 'POST' && <label className="form-field"><span className="form-label">Request body</span><textarea rows={6} value={apiRequest.body} onChange={(event) => setApiRequest((current) => ({ ...current, body: event.target.value }))}/></label>}<button className="button button-primary" onClick={runApi}><Play size={15}/> Send request</button>
          {apiRequest.method === 'POST' && <p className="form-hint">This request body is only validated by the local simulation; no contact message is sent or stored.</p>}
          <div className="request-headers"><h3>Request headers</h3><pre>{JSON.stringify(apiRequest.method === 'POST' ? { Accept: 'application/json', 'Content-Type': 'application/json' } : { Accept: 'application/json' }, null, 2)}</pre></div>
          {apiResponse && <div className="api-response"><div className="response-heading"><b>{apiResponse.status} {apiResponse.label}</b><span>{apiResponse.time}ms</span></div><h3>Response headers</h3><pre>{JSON.stringify(apiResponse.headers, null, 2)}</pre><h3>Response body</h3><pre>{JSON.stringify(apiResponse.data, null, 2)}</pre></div>}
        </div></div> : <div className="editor-workspace"><div className="editor-toolbar"><div className="language-tabs" role="tablist" aria-label="Editor language">{(Object.keys(languageLabels) as Language[]).map((key) => <button key={key} role="tab" aria-selected={language === key} onClick={() => { setLanguage(key); setOutput('Run an example to inspect its output.') }}>{languageLabels[key]}</button>)}</div><div className="editor-options"><label><input type="checkbox" checked={synced} onChange={(event) => setSynced(event.target.checked)}/> Match site theme</label><button className="icon-button editor-theme-button" onClick={() => { setSynced(false); setEditorTheme((value) => value === 'dark' ? 'light' : 'dark') }} aria-label={`Switch editor to ${activeEditorTheme === 'dark' ? 'light' : 'dark'} theme`}>{activeEditorTheme === 'dark' ? <Sun size={16}/> : <Moon size={16}/>}</button></div></div>
          <div className="example-snippets"><span>Load representative example:</span><button onClick={() => selectExample('java', examples.java)}>Spring Boot controller</button><button onClick={() => selectExample('java', `-- V1__create_products.sql\nCREATE TABLE products (\n  id BIGSERIAL PRIMARY KEY,\n  name VARCHAR(120) NOT NULL,\n  price NUMERIC(10,2) NOT NULL CHECK (price >= 0)\n);`)}>PostgreSQL migration</button><button onClick={() => selectExample('typescript', `const app = new Hono();\napp.get('/v1/projects', (c) => c.json({\n  data: projects,\n  count: projects.length,\n}));`)}>Hono route</button><button onClick={() => selectExample('java', `public record ProductRequest(String name, BigDecimal price) {}\n\npublic Product create(ProductRequest request) {\n  if (request.price().signum() < 0) {\n    throw new IllegalArgumentException("Price must be non-negative");\n  }\n  return repository.save(new Product(request.name(), request.price()));\n}`)}>Java business rule</button></div>
          <p className="representative-note">Representative examples for learning · not code copied from a project repository.</p>
          <div className="code-editor-wrap"><CodeMirror value={code[language]} height="360px" theme={activeEditorTheme === 'dark' ? oneDark : 'light'} extensions={extensions} onChange={changeCode} basicSetup={{ lineNumbers: true, foldGutter: true, highlightActiveLine: true, autocompletion: true }} aria-label={`${languageLabels[language]} code editor`}/></div>
          {snippetMessage && <p className="editor-message" role="status">{snippetMessage}</p>}
          {language === 'javascript' || language === 'typescript' ? <Sandbox source={code[language]} language={language} onOutput={(value, failed) => { setOutput(value); if (failed) setSnippetMessage('The code raised an error in the isolated sandbox.') }}/>
            : language === 'python' ? <button className="button button-primary run-button" type="button" onClick={runPython} disabled={runningPython}><Play size={15}/>{runningPython ? 'Starting Python…' : 'Run Python (Pyodide)'}</button>
            : <p className="runner-unavailable">A Java runner is not configured. The editor can display Java examples, but does not execute them.</p>}
          <div className="output-panel"><div><Terminal size={15}/> OUTPUT</div><pre>{output}</pre></div><p className="keyboard-hint">Shortcut: Ctrl/Cmd + Enter · Editor contents are saved in this browser.</p>
        </div>}
    </section></main>
}

export default Playground
