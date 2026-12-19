    import { useState } from "react";
    import { motion } from "motion/react";
    import {
    Play,
    Terminal,
    Code2,
    CheckCircle2,
    AlertCircle,
    Clock,
    } from "lucide-react";

    type Language = "java" | "python" | "typescript";
    type Scenario = "success" | "invalid" | "not-found";

    const codeExamples: Record<Language, string> = {
    java: `@PostMapping("/api/products")
    public ResponseEntity<?> createProduct(
        @Valid @RequestBody ProductRequest request
    ) {
        Product product = productService.create(request);

        return ResponseEntity
            .status(HttpStatus.CREATED)
            .body(product);
    }

    // ProductService.java

    public Product create(ProductRequest request) {
        Product product = new Product();

        product.setName(request.name());
        product.setPrice(request.price());

        return productRepository.save(product);
    }`,

    python: `@app.post("/api/products")
    def create_product(request: ProductRequest):
        product = {
            "name": request.name,
            "price": request.price
        }

        saved_product = database.save(product)

        return saved_product, 201


    # Request validation

    class ProductRequest(BaseModel):
        name: str
        price: float`,
    
    typescript: `app.post("/api/products", async (c) => {
    const body = await c.req.json();

    const validated = productSchema.safeParse(body);

    if (!validated.success) {
        return c.json({ error: "Invalid request" }, 400);
    }

    const product = await db
        .insert(products)
        .values(validated.data)
        .returning();

    return c.json(product[0], 201);
    });`,
    };

    const scenarios: Record<
    Scenario,
    {
        label: string;
        method: string;
        endpoint: string;
        payload: string;
    }
    > = {
    success: {
        label: "Create product",
        method: "POST",
        endpoint: "/api/products",
        payload: `{
    "name": "Mechanical Keyboard",
    "price": 4500
    }`,
    },
    invalid: {
        label: "Invalid product",
        method: "POST",
        endpoint: "/api/products",
        payload: `{
    "name": "",
    "price": -500
    }`,
    },
    "not-found": {
        label: "Get missing product",
        method: "GET",
        endpoint: "/api/products/999",
        payload: `No request body`,
    },
    };

    function CodeLab() {
    const [language, setLanguage] = useState<Language>("java");
    const [scenario, setScenario] = useState<Scenario>("success");
    const [running, setRunning] = useState(false);
    const [result, setResult] = useState<Scenario | null>(null);

    const selectedScenario = scenarios[scenario];

    const runRequest = () => {
        setRunning(true);
        setResult(null);

        window.setTimeout(() => {
        setResult(scenario);
        setRunning(false);
        }, 900);
    };

    const executionLogs: Record<Scenario, string[]> = {
        success: [
        "HTTP request received",
        "Request body parsed",
        "Validation passed",
        "ProductService.create() executed",
        "ProductRepository.save() executed",
        "Database record created",
        "HTTP 201 Created",
        ],
        invalid: [
        "HTTP request received",
        "Request body parsed",
        "Validation started",
        "Validation failed: name cannot be empty",
        "Validation failed: price must be positive",
        "Request rejected",
        "HTTP 400 Bad Request",
        ],
        "not-found": [
        "HTTP request received",
        "Product ID: 999",
        "ProductRepository.findById(999)",
        "No matching record found",
        "ResourceNotFoundException raised",
        "HTTP 404 Not Found",
        ],
    };

    const isSuccess = result === "success";

    return (
        <section id="playground" className="code-lab-section section">
        <div className="container">
            <motion.div
            className="section-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            >
            <span className="section-label">INTERACTIVE PLAYGROUND</span>
            <h2>See how the <span>backend works.</span></h2>
            <p>
                Explore API requests, validation, business logic and database
                operations through a simulated backend environment.
            </p>
            </motion.div>

            <div className="code-lab-window glass">
            <div className="code-lab-toolbar">
                <div className="window-controls">
                <span />
                <span />
                <span />
                </div>

                <div className="window-title">
                <Terminal size={16} />
                <span>order-processing / api-simulator</span>
                </div>

                <span className="environment-badge">SIMULATED ENVIRONMENT</span>
            </div>

            <div className="code-lab-content">
                <div className="code-panel">
                <div className="panel-heading">
                    <div>
                    <Code2 size={17} />
                    <span>Code Preview</span>
                    </div>

                    <select
                    value={language}
                    onChange={(event) =>
                        setLanguage(event.target.value as Language)
                    }
                    aria-label="Select programming language"
                    >
                    <option value="java">Java</option>
                    <option value="python">Python</option>
                    <option value="typescript">TypeScript</option>
                    </select>
                </div>

                <pre className="code-editor">
                    <code>{codeExamples[language]}</code>
                </pre>
                </div>

                <div className="request-panel">
                <div className="panel-heading">
                    <div>
                    <Terminal size={17} />
                    <span>API Request</span>
                    </div>
                </div>

                <label htmlFor="scenario-select">Choose a request</label>

                <select
                    id="scenario-select"
                    value={scenario}
                    onChange={(event) => {
                    setScenario(event.target.value as Scenario);
                    setResult(null);
                    }}
                    className="scenario-select"
                >
                    {Object.entries(scenarios).map(([key, value]) => (
                    <option key={key} value={key}>
                        {value.label}
                    </option>
                    ))}
                </select>

                <div className="request-endpoint">
                    <span className={selectedScenario.method === "GET" ? "method-get" : "method-post"}>
                    {selectedScenario.method}
                    </span>
                    <code>{selectedScenario.endpoint}</code>
                </div>

                <span className="payload-label">REQUEST BODY</span>

                <pre className="request-payload">
                    {selectedScenario.payload}
                </pre>

                <button
                    className="run-button"
                    onClick={runRequest}
                    disabled={running}
                >
                    {running ? (
                    <>
                        <Clock size={17} className="spin-icon" />
                        Processing Request...
                    </>
                    ) : (
                    <>
                        <Play size={17} />
                        Run Request
                    </>
                    )}
                </button>
                </div>
            </div>

            <div className="execution-panel">
                <div className="panel-heading">
                <div>
                    <Terminal size={17} />
                    <span>Execution Trace</span>
                </div>

                {result && (
                    <span className={isSuccess ? "result-success" : "result-error"}>
                    {isSuccess ? "SUCCESS" : "REQUEST FAILED"}
                    </span>
                )}
                </div>

                {!result && !running && (
                <div className="empty-execution">
                    <Terminal size={28} />
                    <p>Waiting for request...</p>
                    <span>Select a scenario and run it to inspect execution.</span>
                </div>
                )}

                {running && (
                <div className="empty-execution">
                    <Clock size={28} className="spin-icon" />
                    <p>Processing request...</p>
                </div>
                )}

                {result && (
                <div className="execution-logs">
                    {executionLogs[result].map((log, index) => (
                    <motion.div
                        className="execution-log"
                        key={`${result}-${index}`}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.08 }}
                    >
                        {result === "success" ? (
                        <CheckCircle2 size={15} />
                        ) : (
                        <AlertCircle size={15} />
                        )}
                        <span>{log}</span>
                    </motion.div>
                    ))}
                </div>
                )}

                {result && (
                <div className="response-box">
                    <div className="response-header">
                    <span>HTTP RESPONSE</span>
                    <strong className={isSuccess ? "response-success" : "response-error"}>
                        {result === "success"
                        ? "201 Created"
                        : result === "invalid"
                            ? "400 Bad Request"
                            : "404 Not Found"}
                    </strong>
                    </div>

                    <pre>
                    {result === "success"
                        ? JSON.stringify(
                            {
                            id: 101,
                            name: "Mechanical Keyboard",
                            price: 4500,
                            status: "CREATED",
                            },
                            null,
                            2
                        )
                        : JSON.stringify(
                            {
                            error:
                                result === "invalid"
                                ? "Validation failed"
                                : "Product not found",
                            status: result === "invalid" ? 400 : 404,
                            },
                            null,
                            2
                        )}
                    </pre>
                </div>
                )}
            </div>
            </div>

            <p className="simulation-note">
            This is an interactive simulation. Requests and database operations
            are predefined; no live backend or database is being accessed.
            </p>
        </div>
        </section>
    );
    }

    export default CodeLab;