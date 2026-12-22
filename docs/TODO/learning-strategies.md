### Engineering-focused Python roadmap: From fundamentals to AI-assisted engineering

Objective: Develop the ability to design, implement, test, debug, automate, and maintain production-quality software using Python, while understanding how AI fits into modern engineering workflows.

I would approach this differently from a conventional Python course.

The goal isn't to become someone who knows hundreds of Python functions. The goal is to become an engineer who can use Python to solve real problems, work across different technical domains, and evaluate code regardless of whether a human or AI wrote it.

This roadmap covers six engineering domains:

* Software engineering

* DevOps and infrastructure automation

* API development and integration

* Data engineering

* AI and machine learning engineering

* Testing, reliability, and software maintenance

It also establishes a learning philosophy that prevents tutorial dependency and excessive reliance on AI.

### Part 1. The learning philosophy

### 1\. Learn to reason before learning to code

Programming is fundamentally about translating a problem into a sequence of operations that a computer can execute.

Consider an automation task:

You have 100 configuration files. You need to identify invalid files, validate their contents, and report the results.

Before writing Python, establish:

* What information enters the program?

* What rules determine whether a file is valid?

* What happens when a file is missing?

* What happens when a file contains invalid data?

* What should the program produce?

* How do you verify the output?

This is computational thinking.

The engineering problem-solving cycle

Understand the problem

Requirements, constraints, expected behavior

Design the solution

Inputs, outputs, data structures, algorithms

Implement

Translate the design into Python

Verify

Tests, edge cases, correctness

Improve and maintain

Reliability, security, performance, documentation

Repeat this cycle whenever requirements or assumptions change.

Learn to perform this cycle without depending on an AI-generated implementation.

### 2\. Use AI to strengthen understanding, not bypass it

There are three levels of AI-assisted programming.

| Level        | AI responsibility              | Your responsibility            |
| ------------ | ------------------------------ | ------------------------------ |
| Beginner     | Tutor                          | Understand and implement       |
| Intermediate | Reviewer and debugging partner | Design and verify              |
| Advanced     | Engineering collaborator       | Own architecture and decisions |

I recommend a deliberate progression.

Beginner

* Ask AI to explain concepts.

* Request small exercises.

* Ask for hints instead of solutions.

* Explain your code to AI and ask it to challenge your reasoning.

Intermediate

* Ask AI to identify edge cases.

* Request code reviews.

* Generate test scenarios.

* Compare alternative implementations.

* Investigate unfamiliar libraries.

Advanced

* Delegate bounded implementation tasks.

* Ask AI to inspect architectural implications.

* Review generated changes.

* Validate security and performance.

* Require tests and evidence before accepting changes.

The important distinction is that AI can perform implementation work, but you remain responsible for correctness.

### 3\. Adopt the implementation-verification loop

### The engineering feedback loop

1\. Design

Define expected behavior.

2\. Implement

Write or generate code.

4\. Improve

Refactor and strengthen.

3\. Verify

Test and inspect results.

The loop is continuous. Passing one test suite does not establish correctness for every possible input.

Never accept code merely because:

* It runs without exceptions.

* AI says it is correct.

* The example output looks reasonable.

* The test suite passes without meaningful assertions.

* The implementation resembles a familiar solution.

Correctness must be established against requirements and observable behavior.

### Part 2. The Python engineering curriculum

I recommend organizing the roadmap into 12 milestones.

### Milestone 0: Development environment and tooling

Objective: Understand the environment in which Python programs execute.

Learn:

| Topic                | What to understand                 |
| -------------------- | ---------------------------------- |
| Python installation  | Interpreter, versions, execution   |
| Terminal             | Commands, arguments, exit codes    |
| VS Code / Neovim     | Editing, running, debugging        |
| Virtual environments | Project isolation                  |
| pip                  | Dependency installation            |
| pyproject.toml       | Project configuration and metadata |
| Git                  | Version control                    |
| GitHub               | Repository collaboration           |

Practical exercises:

* Install and inspect Python.

* Run a Python script from the terminal.

* Create a virtual environment.

* Install a third-party package.

* Create a Git repository.

* Commit a working Python application.

* Reproduce the environment from project instructions.

Deliverable: A reproducible Python development environment.

Recommended resources:

* [Official Python tutorial](https://docs.python.org/3/tutorial/?utm_source=chatgpt.com)

* [Python virtual environments](https://docs.python.org/3/library/venv.html?utm_source=chatgpt.com)

* [Python packaging guide](https://packaging.python.org/en/latest/?utm_source=chatgpt.com)

* [Git documentation](https://git-scm.com/doc?utm_source=chatgpt.com)

### Milestone 1: Python language fundamentals

Beginner

Objective: Understand the language well enough to write programs independently.

Learn these topics in order:

| Area         | Concepts                             |
| ------------ | ------------------------------------ |
| Basic syntax | Indentation, expressions, statements |
| Variables    | Assignment, naming, scope basics     |
| Data types   | int, float, str, bool, None          |
| Collections  | list, tuple, set, dict               |
| Operators    | Arithmetic, comparison, logical      |
| Control flow | if, elif, else                       |
| Iteration    | for, while                           |
| Functions    | Parameters, return values, scope     |
| Strings      | Formatting, parsing, manipulation    |
| Files        | Reading, writing, paths              |
| Exceptions   | try, except, finally, raise          |
| Modules      | Imports, packages, standard library  |

Don't just memorize definitions.

For example, understand why a dictionary is useful for counting occurrences:

```python
transactions = [
    {"category": "food", "amount": 50},
    {"category": "transport", "amount": 20},
    {"category": "food", "amount": 30},
]

totals = {}

for transaction in transactions:
    category = transaction["category"]
    amount = transaction["amount"]

    totals[category] = totals.get(category, 0) + amount

print(totals)
```

Expected output:

```text
{'food': 80, 'transport': 20}
```

Now challenge yourself:

* What happens if `amount` is missing?

* What happens if `amount` is a string?

* What happens if the category is empty?

* What happens if the list contains no transactions?

These questions develop engineering judgment.

Deliverable: A command-line expense calculator.

### Milestone 2: Problem-solving and computational thinking

Beginner

Objective: Become comfortable solving problems without tutorials.

Study:

* Problem decomposition

* Algorithms

* Pseudocode

* Flow control

* Searching and sorting

* Time and space complexity

* Data structure selection

* State management

* Boundary conditions

Start with small problems.

| Exercise                 | Engineering concept         |
| ------------------------ | --------------------------- |
| Count log entries        | Dictionaries                |
| Find duplicate files     | Sets and hashing            |
| Parse configuration      | Strings and data structures |
| Calculate resource usage | Aggregation                 |
| Validate user input      | Conditions and exceptions   |
| Process large lists      | Iteration and efficiency    |

Use:

* [Practice Python](https://www.practicepython.org/?utm_source=chatgpt.com)

* [Codewars](https://www.codewars.com/?utm_source=chatgpt.com)

* [Python Tutor](https://pythontutor.com/?utm_source=chatgpt.com)

* [LeetCode](https://leetcode.com/?utm_source=chatgpt.com)

Progression requirement: Solve an unfamiliar problem, test at least three distinct input scenarios, and explain why the solution works.

### Milestone 3: Intermediate Python and software design

Intermediate

This is where you transition from writing scripts to engineering maintainable programs.

Learn:

Object-oriented programming

* Classes and objects

* Encapsulation

* Composition

* Inheritance

* Polymorphism

* Abstract interfaces

* Dataclasses

Advanced language features

* List and dictionary comprehensions

* Iterators and generators

* Decorators

* Context managers

* Type hints

* Structural pattern matching

* Enums

* Protocols

* Functional programming concepts

Software design

* Separation of concerns

* Single responsibility

* Dependency injection

* Cohesion and coupling

* Error handling strategies

* Configuration management

* Logging

* Project structure

Example project structure:

```text
resource-monitor/
├── pyproject.toml
├── README.md
├── src/
│   └── resource_monitor/
│       ├── __init__.py
│       ├── collector.py
│       ├── models.py
│       ├── reporting.py
│       └── cli.py
└── tests/
    ├── test_collector.py
    └── test_reporting.py
```

Deliverable: A modular command-line resource monitoring application.

### Milestone 4: Testing, debugging, and quality engineering

This milestone deserves special attention.

Testing should not be something you add after writing an application. It should be part of how you design and implement it.

### Testing pyramid

### Testing strategy

E2E

Complete user workflows

Integration

Interactions between components

Unit tests

Individual functions and components

Learn:

* `pytest`

* Fixtures

* Parameterized tests

* Mocking

* Test doubles

* Integration testing

* Regression testing

* Property-based testing

* Coverage analysis

* Debugging with breakpoints

* Logging and tracing

Recommended resources:

* [pytest](https://docs.pytest.org/?utm_source=chatgpt.com)

* [Hypothesis](https://hypothesis.readthedocs.io/?utm_source=chatgpt.com)

* [Coverage.py](https://coverage.readthedocs.io/?utm_source=chatgpt.com)

### Your mandatory test matrix

Every project should consider these categories.

| Test category    | Example                                            |
| ---------------- | -------------------------------------------------- |
| Normal input     | Valid configuration                                |
| Empty input      | Empty file or list                                 |
| Missing values   | Missing required field                             |
| Invalid input    | Incorrect data type                                |
| Duplicates       | Repeated records                                   |
| Boundary         | Zero, minimum, maximum                             |
| Unexpected input | Unknown configuration key                          |
| Failure          | Permission denied                                  |
| Regression       | Previously fixed defect                            |
| Concurrency      | Multiple simultaneous operations, where applicable |

Here is a simple example:

```python
def calculate_total(amounts: list[float]) -> float:
    if not isinstance(amounts, list):
        raise TypeError("amounts must be a list")

    total = 0.0

    for amount in amounts:
        if isinstance(amount, bool) or not isinstance(
            amount, (int, float)
        ):
            raise ValueError("amounts must contain numbers")

        total += amount

    return total
```

Tests:

```python
import pytest

from calculator import calculate_total

def test_calculates_total():
    assert calculate_total([10, 20, 30]) == 60

def test_empty_list():
    assert calculate_total([]) == 0

def test_duplicate_values():
    assert calculate_total([10, 10, 20]) == 40

def test_rejects_invalid_values():
    with pytest.raises(ValueError):
        calculate_total([10, "invalid"])

def test_rejects_boolean_values():
    with pytest.raises(ValueError):
        calculate_total([10, True])

def test_rejects_non_list_input():
    with pytest.raises(TypeError):
        calculate_total("10")
```

A further production improvement would use `Decimal` rather than binary floating-point arithmetic for financial calculations.

Deliverable: A tested Python application with documented test cases and regression coverage.

### Part 3. Specialize Python across engineering domains

After the foundations, don't try to master every Python ecosystem simultaneously.

Build a common foundation, then develop domain-specific competencies.

### Milestone 5: Software engineering and application development

Software engineering

Objective: Build maintainable applications that solve real problems.

Learn:

* Application architecture

* REST API design

* HTTP and HTTPS

* JSON serialization

* Authentication and authorization

* Database integration

* SQL and relational modeling

* Environment configuration

* Dependency management

* Application logging

* Error handling

* API documentation

Recommended libraries and frameworks:

| Technology | Purpose                   |
| ---------- | ------------------------- |
| FastAPI    | API development           |
| Pydantic   | Data validation           |
| SQLAlchemy | Database integration      |
| Alembic    | Database migrations       |
| HTTPX      | HTTP clients              |
| Typer      | Command-line applications |
| Rich       | Terminal interfaces       |

Resources:

* [FastAPI](https://fastapi.tiangolo.com/?utm_source=chatgpt.com)

* [Pydantic](https://docs.pydantic.dev/?utm_source=chatgpt.com)

* [SQLAlchemy](https://docs.sqlalchemy.org/?utm_source=chatgpt.com)

* [Typer](https://typer.tiangolo.com/?utm_source=chatgpt.com)

Projects:

* Build a task management API.

* Add PostgreSQL integration.

* Implement authentication.

* Add validation and structured errors.

* Write unit and integration tests.

* Document endpoints.

* Containerize the application.

![Dependencies - FastAPI](https://images.openai.com/static-rsc-4/3akNLGvtueXRBaPnoZYkJkWULIJbK7U_DGJ0ipRQQJWDvonyf3GwwW5GdS4UtKUc-Q2zkq_uwBmqvnuHsWVnewSzDDlC-r5xRd_A_PoNUdu4Rac5Qm8KzhGu4rMStN2984prMeZKC9ghYbs3LhDY2CDhH3a1HwenNuFyLPr4VCf1TQsXtc7YjH1hkmrUPtnk?purpose=fullsize)

![CRM_Demo Description](https://images.openai.com/static-rsc-4/qigNwv0IE6t_E_jGLv05xZKR1W-d9etCyJ1b6NvKfV8MUsJJJ8vldIhl-DAqhhAbd9Jp_wCD7B0CXDNzdGPQiVf2OUsySL4xCy_bNhqQzjqQ5ZsnldOuNZlscsSLkMk6wpmdeX-luW8TS4yOY2HBdSnNqLHMRucooOeM3QdQ5EEcv9LeXEt8o7mdyki1RHYf?purpose=fullsize)

![Deploy a simple 3-tier Application using Docker Compose | by Prerana Blown Lama | Feb, 2026 | Medium](https://images.openai.com/static-rsc-4/2W56oqd-svz0SR8rbYKAJTNdkTWpjbSI9Lp1ShSKQCkGFI0kkGvZYvv35kM42JzGvcOVC3mlsR2w1xpJtyDUtdr86zon36s57COCVKve-4vSVlFlflvvDFCZJaodQCbfpehQ56dq_UgPsVLU5LnaZEt7SC4TW1Dy_OX79JJg5cB9-sMHEzATbNTKa1UWUvjz?purpose=fullsize)

![FastAPI Path Operations for Teams - Other Models - SQLModel](https://images.openai.com/static-rsc-4/xQT6YnZ2QzMOZEzNpFJ7fd3EbnQIcAYBNIwC5jkWuaLvS76guEKoc_vRQfooWZRxvSlkoko8h0shVWKb6EZIWXJflSXnF2eqRe0XY7rg43plrhXyi-4VNZy2MmJ9BYoLlQH7MO3sWq44sxXdGPgfeWKV-v-8wipr2kiaU_09yv2SD4VUJ2IqbWOiyjtg276k?purpose=fullsize)

![View, Functions and Stored Procedures in PostgreSQL — What are they and when to use them? | by Kalaichitra Rangasamy | Medium](https://images.openai.com/static-rsc-4/olXe-Rdit3CVhgL5YjQLB0LbkkhR7XkVzA4IaBT1uiKqDqaY9_BsTHMUqeSVR6ijTNYVeNRqSaVq_OJx_h3y7kCxz1gImmZjTi9C417vECsFf9j9IJCd4DIgI5rz5DDQg4SKGHpjABdh-8GwMfcLPj0Xd_lBFky3b8Cs1QW7dnb4TtLSdG3Z1duhMGbtCfvE?purpose=fullsize)

![Deploy use only Docker Image :: DEPLOY APPLICATION ON DOCKER CONTAINER](https://images.openai.com/static-rsc-4/n2yzzVmNbAILC_JTt4Muguv__CBlXyHck1gw02iAeVSXUYkigmXft6R4jMvT35d0wmptzXFKJ94V-sq6E91wUoePlk108IUAVLMu-3DVmp4QLSXvf0glS1xAdmf-xDuVQMRAmAJIzSEuBEga4Cn9v7W5SvS39KYf3iClvL9hEAutgcSwPPsTRucdDqqsvr0P?purpose=fullsize)

![Build a FastAPI-Powered API with Python in Minutes | Codecademy](https://images.openai.com/static-rsc-4/-gE34koWb2yOguhOL_MAjzXVWCnXDIjwpBhVLw_Rugz3GhxFYPLO6BS9sffMlwrUFeM7o4hMP9jB0ap0kdPOxdXOTZdBk1-3U7bVN4biNpMYsq4tJCk8HwAh3qry-hLbdJZ8uAegRVVP19YsG4-IieNeTCLiIbM5JpKLkgaT1smMx-JW8NOO-nVWlzba9Qn-?purpose=fullsize)

![Create ER Diagrams for PostgreSQL with a Free Design Tool](https://images.openai.com/static-rsc-4/h4wxzRfpfNLIUBFbq_wZWyE_b409mVFX5eEl-tOavsNjCclfEkpBfHmhp3GDf1R-XsAqhR1-BCoZvEuxAXUI2jFc07LxAKyU7vUD-B32Cv_p0GGdPOxDSG-fYv6nSeyHVp6zNt-ktnNYrdWBXwQNdIYir1x9hYSTkNZjlnXXjPJgQBIzhfWLerNexMYl4vQs?purpose=fullsize)

![docker-composeでDjango開発環境を構築する](https://images.openai.com/static-rsc-4/JwN1jhzZ7gRar7XhATSWeYz56zh6jInEin1ILdwhMcikQPPnD3VcVWkzSv7dTOLhBpQ24q3GBaXKQnacKx28Nb58Opy5hKA_u8tqfiXHhfrvhvgpvW92ZfTLhYdTvsrM_EPPQZg9K3WLkcmcvrjF8sfCNV_zJiiAETEliEG-M2UEnemp1AFOz4cyWMoeuI90?purpose=fullsize)

Completion criteria: Another developer can install, configure, run, test, and understand your application without needing your assistance.

### Milestone 6: DevOps and infrastructure automation

DevOps engineering

Objective: Use Python to automate infrastructure operations and engineering workflows.

This is particularly important because Python can connect operating systems, cloud platforms, APIs, deployment systems, and configuration management tools.

Learn:

| Area              | Topics                         |
| ----------------- | ------------------------------ |
| OS automation     | os, pathlib, shutil            |
| Processes         | subprocess, process management |
| System monitoring | CPU, memory, disk              |
| Configuration     | JSON, TOML, YAML               |
| Networking        | DNS, sockets, HTTP             |
| Remote operations | SSH, remote APIs               |
| Containers        | Docker APIs and SDKs           |
| Cloud             | Cloud provider SDKs            |
| CI/CD             | Automated build and deployment |
| Observability     | Logs, metrics, alerts          |

Useful libraries:

* `psutil`

* `subprocess`

* `pathlib`

* `requests`

* `httpx`

* `PyYAML`

* `boto3`

* `docker`

Resources:

* [Python subprocess](https://docs.python.org/3/library/subprocess.html?utm_source=chatgpt.com)

* [psutil](https://psutil.readthedocs.io/?utm_source=chatgpt.com)

* [Boto3](https://boto3.amazonaws.com/v1/documentation/api/latest/index.html?utm_source=chatgpt.com)

* [Docker Engine API](https://docs.docker.com/engine/api/?utm_source=chatgpt.com)

Projects:

* System resource monitoring CLI.

* Automated configuration validator.

* Log collection and analysis utility.

* Deployment health-check tool.

* Infrastructure inventory collector.

* Backup verification and reporting utility.

![5 Imperdibles aplicaciones para línea de comandos de Linux  - Fabio.com.ar](https://images.openai.com/static-rsc-4/uLaO7_YyErXfH99npM2ggekavYRGgBXpQ_FTfrtIIyKKUxmR-lcfndIE1xDRpw4LY2ntq0Z-J1wT86HDBX8BzBBC6VfWgZSFJi4gDdQzEYTxMU-1wTI9N8K1HcxmOyqJu3hVchHOBP6mo7_xi48P1ioq_-iudfXMDgBHZTiAXL88ujBrwO8hNqbOwiUetPS9?purpose=fullsize)

![DevOps Architecture:
"Guide to Enhance Your Workflow"](https://images.openai.com/static-rsc-4/mu7gFAQrU8JGXIHZ3bLNLvwP5mfQ5YXXWRsQQPtSGWmxY-pSvmPV92i-IUHVKIpigNDqH8q_CKBj-P7GJBwuWBVnKeiDFHk5qW-D4jaflmFHKDhimEvC1LTeJp-CyYdMHIo0A5jBgBo6wJo0psSr8WECfFt7mREhc0gazWAXueusn-92FDFAE972y0ODfnnL?purpose=fullsize)

![Introduction Observability 3.0: AI-Powered APM = AI Stack + Observability Stack — A Hands-On Guide (Part-2) | by Cumhur M. Akkaya | Medium](https://images.openai.com/static-rsc-4/ozsuhuxQvbMQIYKmMFm_CoAQLoJEQEphaDlXNwSL9Z7TNPLumSCPxulgbiqodN48QZOCozrikqLAzWymW8KD1mgbCyxm51V_Hc3AJLJVTUCeYS7EPz1VnGY18UQUNGjkhJaq9bt6ZpYMjj3UFXNfFMFdN2YR3EHL1Onmru4Lwnuz8TCL8ETRRVsgefd7kFwm?purpose=fullsize)

![How Amazon EKS Auto Mode Simplifies Kubernetes Management | Abhishek Veeramalla posted on the topic | LinkedIn](https://images.openai.com/static-rsc-4/WO8vvNDXRY6WZIqpAGC09kWBsAl8rmpfaagBQ44nL_xOADgGmdQqFcKXf9GQS3bgXudbTuR1Hk7xALkNL_PIwonQSkibDpUQamBkmfarFwFHzZ8xjakFGyFxiVCPHcuLH0UjmQIj8bhhrM5Ou80t9S3D6jgCv9B0c3NgZ5Zh9pq6YBvJ39bjd9svtJD4w6G_?purpose=fullsize)

![Glances - A Versatile System Monitoring Tool for Linux Systems](https://images.openai.com/static-rsc-4/V2a_d8sXjo5N-q4LiqpcL6gOxrT_cByZTLnLz_0rzJdeiPV0eHF-x7TLmNhxCybyhD5lKrZTT_Aoavs71LD5kljmU4UhuCLbYnnQNAxiUU_mCCzACcP2129OanSZlivH_c5LSNVIRFiKb2LF1ej97A3W7l288vAwGoz5OA3Ym3nvUA6WsmXLnO-VUvKWCIAm?purpose=fullsize)

![Grafana Docker and System Monitoring Dashboard – LHlab Wiki](https://images.openai.com/static-rsc-4/_aeT7Uzk6lsNdDvqXQcHbAw3Gpi72PzVP_ZfkCVz9hFFhsz5md1m7VuA4gxn30zVIQGDhIHVBmivGDf7YMZX_-XLpjMIJhfRLPstQzXzy36-EJvkkTjf8Pykg42pc9eg_laE4zvMQaX-meUBaA8f7luk5HUeoDjJOUootIn0sgBQhzs6eHwah3eyBJR79f60?purpose=fullsize)

![Ultimate CI/CD using AWS. What you will learn in this Project: | by Inderjot Singh | Medium](https://images.openai.com/static-rsc-4/z4dnRBNbRSnlJyI8vMAKYiLjfiCxCUqrrm9XpeYMbbh9YY302jXPqIVw_mj1sz4JRSsEMHuvBM7_OsMla6E86kUbKoSw_X6Scyg6a-f8IG_ypvbCkD5tpfBuuakGggmwd7iILOtrb-wKpSwUa0vS3iaEi2Lk9E6mFIIZwFXFUJoIL0dTYzR_XKkN6ENH3LTc?purpose=fullsize)

![Server administration and tool management via Docker | by Constantin Mathe | Medium](https://images.openai.com/static-rsc-4/fau_RGEHrP78IQ1YX28mLDEYQWP7pFd4hcH8uO_fQnuMSFsycoVzKaUJ4_z4RPEKXsVMzGfmx4xVkCCv0T6X7I9I6N9XZf7iSi8MWKfsvYmhA69QBnu51c37Cvu8Ln_bxBgRKIJJhE4M9dGz6oLqClRZ2T7_Fp3_BzTtlnzjHCp-91ZvnSkYtRlfrUcuMFLt?purpose=fullsize)

![GitHub - stefanprodan/dockprom: Docker hosts and containers monitoring with Prometheus, Grafana, cAdvisor, NodeExporter and AlertManager · GitHub](https://images.openai.com/static-rsc-4/WoO3QskBNveGR41Lv03Ayhfnl2caOJOyuJHjnEILRTYuMU1XqtrcPNsEVzuiGeVukw7BrCTsVJC5OutocP50MFJucfr4BKbbBJLSOgCoIgdScl0FV1QEGCCBrBSweqCymgQWo_tGqKTpvy6oyDOpdjYyM6cf778aoT4ctABjPA7J6SHK20Rd1j762zKAHD0U?purpose=fullsize)

![Production-Grade 3‑Tier MERN Deployment on AWS with Docker, Nginx, CI/CD & Terraform | by Ravikant Diwakar | Medium](https://images.openai.com/static-rsc-4/qTSF2OqJYeft-rlO5jtW0IlXDxP0GuJicG1VYN9yflUx8LM-s2WceilvMLdRALWAKkPWs4kuNyOx-qIYfsydwceZmm0FsZIU09A04gkvi-C0LwLEbCYvh3sXhcnDXh33HofRoBqC8H21JnvWo6FW9N5XgBl7vegY8ojZmqX3AA0XPQ3OJkvSsglxnHJj7SHx?purpose=fullsize)

Engineering challenge: Build an infrastructure health checker that detects failures, produces structured reports, and returns meaningful exit codes for CI/CD integration.

Do not let Python replace native tools unnecessarily. Learn when Bash, PowerShell, Ansible, Terraform, or Python is the right tool for a task.

### Milestone 7: API engineering and integration

Integration engineering

Objective: Build reliable systems that communicate with external services.

This deserves its own milestone because modern engineering systems are highly interconnected.

Learn:

* HTTP methods

* Status codes

* Headers

* Request and response bodies

* REST principles

* JSON

* Pagination

* Authentication

* OAuth 2.0

* API keys

* Rate limiting

* Retries and exponential backoff

* Timeouts

* Idempotency

* Webhooks

* API versioning

* OpenAPI specifications

Important distinction:

A successful HTTP response does not necessarily mean the requested business operation succeeded. You must inspect the response structure and validate its meaning.

Projects:

* GitHub API integration.

* API health monitoring service.

* Multi-service data synchronization tool.

* Webhook receiver.

* API rate-limit-aware data collector.

Resources:

* [HTTP documentation](https://developer.mozilla.org/en-US/docs/Web/HTTP?utm_source=chatgpt.com)

* [HTTP semantics specification](https://www.rfc-editor.org/rfc/rfc9110?utm_source=chatgpt.com)

* [HTTPX](https://www.python-httpx.org/?utm_source=chatgpt.com)

* [OpenAPI specification](https://spec.openapis.org/oas/latest.html?utm_source=chatgpt.com)

### Milestone 8: Data engineering

Data engineering

Objective: Process, transform, validate, and move data reliably.

Learn:

| Area                   | Technologies           |
| ---------------------- | ---------------------- |
| Data manipulation      | Pandas, Polars         |
| Numerical computing    | NumPy                  |
| Databases              | PostgreSQL, SQLAlchemy |
| Data formats           | CSV, JSON, Parquet     |
| Data validation        | Pandera, Pydantic      |
| Workflow orchestration | Airflow                |
| Distributed processing | PySpark                |
| Streaming              | Kafka                  |
| Data storage           | Object storage         |

Resources:

* [Pandas](https://pandas.pydata.org/docs/?utm_source=chatgpt.com)

* [Polars](https://docs.pola.rs/?utm_source=chatgpt.com)

* [NumPy](https://numpy.org/doc/?utm_source=chatgpt.com)

* [Apache Airflow](https://airflow.apache.org/docs/?utm_source=chatgpt.com)

* [PySpark](https://spark.apache.org/docs/latest/api/python/?utm_source=chatgpt.com)

Projects:

* CSV ingestion and validation pipeline.

* Data transformation pipeline.

* PostgreSQL reporting system.

* Incremental data synchronization.

* Automated data quality monitoring.

![Data Warehousing Architecture](https://images.openai.com/static-rsc-4/x6tK6ux2IqXxvvC4eojNiwoc7P3qxjn7eU_EeM4WbW9hD-2ficQVyoCM-sXzPlLVoHR3SVbUopiPvzZOmPi6feFJHUK8X7-BICHkcUn40PUP6vRombZCMtVMhgdJ-PGwIJgd2244mFERjANyEzDWQCDxAOyYZ7N647zuVmBB9RKtSf5KW6FbKk9BuGeXJaBz?purpose=fullsize)

![Traditional Airflow Operators - DAG Factory](https://images.openai.com/static-rsc-4/7-JesALvIhXx_Zu5USQKa2MAGw666yeqoO_AAIQjj_CXLxccYilbiI-0SFnqxVM21rBAY3mxzksWSKOyizGkEEaolPbAzUxUEBjD3TYZaKoD8fCPmYwgC4OJJ-O2CZTanAu4SpBI6IiTnHRe6piuOAvCSCxImm5OrrJ_0lGp504c0NBLo0JKTwExcagAVcy9?purpose=fullsize)

![How to Understand Spark Architecture](https://images.openai.com/static-rsc-4/6xhxlR8Bzw2vy67MmMc-dMoK-srqV2ZknqC6jd8TTYj_0rsb2jNPQ0iLy4xoztu7j8e3wvXRdiZ7aGkXC_pLXXtPJPb-qOq0AvJxhtBJwdnNwlLcfzCUSAWDOQSMWXUweNb6r7_MoeVnRnaxmeXqikAuniskUhZ_IPuLATE2XcU7FkqEetJVecsaS4coHdXv?purpose=fullsize)

![An Overview of Data Pipeline Architecture](https://images.openai.com/static-rsc-4/oXU-vfnrHDCgqM7zvWoirylgudYrn748mny-9oxqWbXoMQRbvsK62RrVhroYlwLhZVqh-KZnZIrZ31yAt7B4t4eGAY75jVR_rcEr-u6rfxzCEDLDKtFR12sNDSWy_Idh373pTCxZVg5x7x_bLRnrow30vhQiEuN3GaWN9k5H2RkmqKnPOxUaPJlMuXaWxBQe?purpose=fullsize)

![Understand Apache Airflow Like Never Before | by Darshil Parmar | DataVidhya | Medium](https://images.openai.com/static-rsc-4/JLajxKtiV_T2-FZ5Kw7G2Iim6IwUxFV-pp950RfHZ101Q6TQYHdSE_o0uOyCCW9HQm5r9nHkqen6hws49WJz0y0lbMTPNYU1fSrdZud53kLntTVRRIlxFKO6Cjf_ey2f6kTYg-2FqcaeCTnk8C7HbtJ-us3zU9mqIZaNvRZWp4HcyMsI8FFbFdiVqMLg4k2u?purpose=fullsize)

![A Fresh Look at Optimizing Apache Spark Programs](https://images.openai.com/static-rsc-4/1mz-_0Uk_g5PUTrNsl-zo7EndFL4r7VqV2rNETauziUrlOCCSM7R4N61fnFIhnDMge9tuKWoXR1ue4ygr9JpbjFdUg7NMv5Da8_VGVQRmLa9wlbS-g8i4il9f7SxUDNm0sotaFgbXud7vN2gWEgQ1emqV7EkFbYwP2mLEFr1Whvme9i6asgJ8_hRO4QNuj5f?purpose=fullsize)

![End-to-End Data Engineering Project: Food Order ETL Pipeline using MySQL & Power BI — Hands-On Project + Code (2026) | Data Vidhya](https://images.openai.com/static-rsc-4/WTFE2SA8j0Q4lp5lMotTRqENguExBuCsC1GygrxbF1kVbiWXyAQQIVUva9emPnhsmkwzjqb8NRZynrNgrrFs4GzcY0vtS-4aciDEjDlAt4qa3cKTnrEvUDh_xgrqzyBkO688eRpeuaXQntIpFaC99vzBt6KKOFSBGV8CDoyvzXOlDBu4OFyLhB2jX3l3vuB4?purpose=fullsize)

![Apache Airflow® Quickstart | Astronomer Documentation](https://images.openai.com/static-rsc-4/lA47s1mfWSu0l8zsHImcnQWkfg2CCcZzY3nhf170z1n3PBJ6GnZ5k9vISHp1ciETJy9tMhqLNleSveD6UJe0jCZSlcdpZAzjYeqh6u75blemNy_6zt_BM8w_Q5sOiZ_BFgzvwMncUY9SSFnRMAomdQP16suwGgyq9IJShP1cjdfSwnew2fzIKj1JI3jlosBr?purpose=fullsize)

![Databricks Open Sources Declarative Pipelines: A New Era for Apache Spark Workflows | by THE BRICK LEARNING | Towards Data Engineering | Medium](https://images.openai.com/static-rsc-4/U1fCpM-Zr6NW2KbhZBW4RS7AxzSaeC-wZ_VxBuuO1I9KcvguWHHmYlA7ElOyaEaplzas8uWM1hAsNzyosK1JBOkXcY49fzO6Jl_a4Fic3eHZTfXHwm_0R2N3CjR09dvrqRD6mHlQ1QTIUP-ox4Wd3Ln_E2TQ9enpX2pdAG0KxISbYeEima-DCMQgdmFO6-kJ?purpose=fullsize)

Your projects should address:

* Missing records

* Duplicate records

* Invalid schemas

* Incorrect data types

* Data drift

* Failed ingestion

* Partial processing

* Reprocessing

* Data lineage

Engineering challenge: Design a pipeline that can safely resume after a failure without corrupting previously processed data.

### Milestone 9: AI and machine learning engineering

AI engineering

Objective: Understand how to build applications that use machine learning models and AI services.

Don't confuse AI application development with training large models from scratch.

Start with the fundamentals:

Python and mathematical foundations

* NumPy

* Pandas

* Basic statistics

* Probability

* Linear algebra

* Data preparation

* Model evaluation

Machine learning

* Supervised learning

* Unsupervised learning

* Classification

* Regression

* Feature engineering

* Training and validation

* Overfitting and underfitting

* Model evaluation

AI application engineering

* Model APIs

* Embeddings

* Vector databases

* Retrieval-augmented generation (RAG)

* Prompt engineering

* Tool calling

* Structured outputs

* Evaluation

* Model observability

* Security and prompt injection

Technologies:

| Technology       | Purpose             |
| ---------------- | ------------------- |
| scikit-learn     | Traditional ML      |
| PyTorch          | Deep learning       |
| Hugging Face     | Models and datasets |
| FastAPI          | AI service APIs     |
| Vector databases | Similarity search   |
| MLflow           | Experiment tracking |

Resources:

* [Scikit-learn](https://scikit-learn.org/stable/user_guide.html?utm_source=chatgpt.com)

* [PyTorch tutorials](https://pytorch.org/tutorials/?utm_source=chatgpt.com)

* [Hugging Face courses](https://huggingface.co/learn?utm_source=chatgpt.com)

* [MLflow](https://mlflow.org/docs/latest/?utm_source=chatgpt.com)

Projects:

* Build a simple classification model.

* Create a document search application.

* Build a RAG-based documentation assistant.

* Create an API around a machine learning model.

* Add evaluation and monitoring.

![🧠 RAG Architecture: The Brains Behind Retrieval-Augmented Generation | by HARI KRISHNA BEKKAM | Medium](https://images.openai.com/static-rsc-4/ShHPS1NP1lAZwHmnuv1xrmGo2RTlXyXCmu33RGsgW3CrQKpej_eAMdvGlYY5nLPt2OsHawUGXuKNjB6fwbVRYGU39X0Y7UA-ruYlPoinghF0bmGWBYMmwuaGAlPRtlK-eAdOTN8GTbBvyHphLhzTiSGMKqSIRexsGaQQNKb-wf-HKRDqjObVMh_utWWPhXQK?purpose=fullsize)

![Artificial intelligence and quantum cryptography | Journal of Analytical Science and Technology | Springer Nature Link](https://images.openai.com/static-rsc-4/_nYsthNTM8cOWnzaagSuTs9j1ZqUqi93DUfahjSDUCfOhkwlgbaVRpF0dVi59X-G7zAiGrnsdnwGh-aFfh2SEmnbh6-FxQhStJhpLFBV30DTvUkFbeaRczTqg6iYHbgThHiuPpeaIK7IBOIlMpdkOy_4agZ_WMSwiJ5TwRsP92gLK5V3gGhsORTyHANKNZAf?purpose=fullsize)

![FAISS, Pinecone and Weaviate: Compare the Search Contract First · OneRuby.dev](https://images.openai.com/static-rsc-4/MsYD2hx3JhSqZ4ALVmfSoTKi100_3fsg9vhIXUz86l75Zc03064RPcdLT3ZD8o-xh7Es9bFtKFhm30a8-LTuWlltfjM4BVjs_li4Q_vgv6G6YufpgkRzwbDdJnL05YEuuTTa4SThip1TGjZi_lkrgmRSRncDifXCx9hehtDZrbQTGxrqZkNGs38cKrnXG7oO?purpose=fullsize)

![Finding Film by Feel: Building a Semantic Movie Search Engine with RAG | by Velu Sankaran | Medium](https://images.openai.com/static-rsc-4/G7IEpzyWpQR6XSC-vbf7Az1Uk9hixZK2NgCGyWYuWPRD67cd5ueqb7vzo5cVehbBKZibAkXdTLtuJGV2RXUOaIgjlTw7plVRdYuvF_EYHBn5tRQmyP0RaWyFkHBHiiehO1QPDNXtlx5dQWWdeXefUtMVd2F1qfz56LE6g8shFv4Oo1ph5jKHfBWdgIiHnIiz?purpose=fullsize)

![Training and Evaluation of Models - KodeKloud](https://images.openai.com/static-rsc-4/S40fVYr54vzAQK9z5Zc1P6T41s1fZZiObPFp7iT7Crm1zRYL3V8rpyxhn0h8pv9Lr66orIB0WhrPc7UeWkcpSfDOwhywLgErqP_S9rTuHYnWm543wuGnXr8S3VNN8vPwWLVs_BlQ4_2bSbl7lKDvUxEImVJbvdNCXuButvIb9a5WTFP8OlQtjvygs23tkdOy?purpose=fullsize)

![Embeddings in Practice: A Research & Implementation Guide | by Adnan Masood, PhD. | Jan, 2026 | Medium](https://images.openai.com/static-rsc-4/G21gmjXHj2lhV8m9Gs7-zY4yDJYnD_ATA0UFJQFMT0ARoO57RgEvsqdioghLoQmoy8R6Gjidyoz-oSYQl8ZuxZL3bVr_6b2PgJZLvnhDnxksKExNt7kPxT-oKp3uQa8TxQLdOP99cAQJBDaWuaLJGDqwxwDc1XXhMTOoZcVyCtTpQCKzCOIyfuZQrl7rAJyO?purpose=fullsize)

![Retrieval-Augmented Generation (RAG): Definition, Architecture, and Implementation | Am I Cited](https://images.openai.com/static-rsc-4/Fj1nvPDU3uyA5aZrYxgsuv1e-GC2bAtcGD0_FJoGBMtX3br3GUT9e5opYGv1WTXCB3INO26JDN0KQD-4K2k2KPaaoVYs-beaVwXyxHZtJwiPdFKWEcrB_fkyBvSiSA1ZJj3EUWn3PLyoREXOreLy0HGbV3ixNY1HEuSPyWHjw0l_WUMYSqX7n-k9WiLSVZcD?purpose=fullsize)

![Evaluating Machine Learning Classifiers: An Attrition Prediction Perspective | by Togy Jose | Medium](https://images.openai.com/static-rsc-4/vaUzTvFQm7LAFvwcuq3R6oKfULSaHUhdGq14-rJqi9Zih4GTrbPu3gdRzvRZAA1L2p05f1yhV1YUBg2_lreVd2tFPZIdvWKChuOjgvBJptxkp9O0HGOt6V85JHI4C0YbkK_4lvWwYiMYA4Ypd5bM7pJfBMzi8Kfc9MY5wfl-MlZIM1FQCSJBwZ32bIchpvNI?purpose=fullsize)

![Revolutionizing AI and search with Vector databases](https://images.openai.com/static-rsc-4/Zrl_rowxZkFlQ-m4b0hISFiXO-mRsbMN-h7Ne6oOiU60GriQEqPjHWvPjtfTBecty0Zao8Y2fhZeRMrdBflMMEBSPStjNfsFqn0XfMY5S3JC6Wm3pPpib52azsGt1c1C8xtWPUFtI00hYNkWngyPJ2PKGPMWeONjsrHhFOfoENL7Scg0sCnCGY-NZE2Ox_1N?purpose=fullsize)

![Retrieval Augmented Generation (RAG): A Comprehensive Visual Walkthrough 🧠📖🔗🤖 | Towards AI](https://images.openai.com/static-rsc-4/TczIb9ZCkDw5FJ86Ib2QtRbHjzgNH1DyWCN_KNzQqWLIG855a7i6Ui8gscDNJ0WINvEltXpi3XFR4Uu2Az31zGKV5mtXzkJSYwyUz_m5Blm5exxqUDasDEdGCLaKhnAclz1v6V4sTSpfbW87Bxl5fZCm1vPGfHk52xk-sU-wZ6o889XqROBVYBEuO2PDxoml?purpose=fullsize)

Important: Learn to evaluate AI outputs. A model returning a plausible answer does not establish factual accuracy.

### Part 4. Advanced Python engineering

### Milestone 10: Concurrency, performance, and scalability

Advanced

Objective: Understand how Python applications behave under real workloads.

Learn:

* Synchronous versus asynchronous execution

* Threads and processes

* `asyncio`

* Async HTTP clients

* Queues

* Multiprocessing

* Memory management

* Profiling

* Caching

* Database query optimization

* Resource management

* Backpressure

Understand when to use:

| Approach               | Suitable workloads                       |
| ---------------------- | ---------------------------------------- |
| Synchronous            | Simple sequential operations             |
| Asyncio                | Many concurrent I/O operations           |
| Threading              | I/O-bound tasks and compatible libraries |
| Multiprocessing        | CPU-intensive Python workloads           |
| Distributed processing | Workloads exceeding one machine          |

Resources:

* [Asyncio](https://docs.python.org/3/library/asyncio.html?utm_source=chatgpt.com)

* [Concurrent futures](https://docs.python.org/3/library/concurrent.futures.html?utm_source=chatgpt.com)

* [Python profiling](https://docs.python.org/3/library/profile.html?utm_source=chatgpt.com)

Project: Build a concurrent infrastructure monitoring service that checks multiple endpoints, collects metrics, and produces a consolidated report.

### Milestone 11: Production engineering and security

Advanced

Objective: Move beyond applications that work locally to applications that can be maintained and operated reliably.

Study:

* Secure secrets management

* Input validation

* Dependency vulnerability management

* Authentication and authorization

* SQL injection prevention

* Secure subprocess execution

* Least privilege

* Structured logging

* Metrics and tracing

* Health checks

* Graceful shutdown

* Deployment strategies

* Rollbacks

* Configuration management

* Database migrations

* Backup and recovery

Recommended resources:

* [OWASP Top 10](https://owasp.org/www-project-top-ten/?utm_source=chatgpt.com)

* [Bandit security scanner](https://bandit.readthedocs.io/?utm_source=chatgpt.com)

* [Ruff](https://docs.astral.sh/ruff/?utm_source=chatgpt.com)

* [mypy](https://mypy.readthedocs.io/?utm_source=chatgpt.com)

* [pytest](https://docs.pytest.org/?utm_source=chatgpt.com)

Deliverable: A deployed application with automated testing, security checks, monitoring, documentation, and a recovery strategy.

### Milestone 12: Engineering architecture and technical leadership

Professional maturity

Objective: Make sound engineering decisions independently.

Learn to evaluate:

* Monolith versus microservices

* Modular architecture

* Domain-driven design

* API boundaries

* Database design

* Event-driven systems

* Message queues

* Distributed systems

* Reliability engineering

* Technical debt

* Maintainability

* Trade-offs between performance and complexity

You should be able to answer:

* Why did you choose this architecture?

* Why did you select this library?

* What alternatives did you consider?

* What happens when a dependency fails?

* How do you recover from partial failure?

* How do you know the system is working correctly?

* What would you change if the workload increased tenfold?

Deliverable: A complete engineering project with an architecture document, implementation, tests, deployment instructions, and documented design decisions.

### Part 5. The AI-assisted learning protocol

This is one of the most important parts of the roadmap.

I recommend establishing rules for how AI participates in your learning.

### 1\. The five modes of AI assistance

| Mode                     | What to ask AI to do                                 |
| ------------------------ | ---------------------------------------------------- |
| Tutor                    | Explain unfamiliar concepts                          |
| Socratic mentor          | Ask questions that expose gaps in your reasoning     |
| Debugging partner        | Help investigate errors without rewriting everything |
| Reviewer                 | Inspect code for correctness and maintainability     |
| Engineering collaborator | Implement bounded tasks under your direction         |

Use different levels of assistance depending on your experience.

### 2\. A practical learning session

A 90-minute learning session could look like this:

### 90-minute deliberate practice

Learn

15 min

Study one concept and understand its purpose.

Implement

25 min

Write code independently, without generated solutions.

Debug

15 min

Investigate errors and explain their causes.

Test

15 min

Add normal, invalid, boundary, and regression cases.

AI review

10 min

Ask AI to challenge your implementation.

Reflect

10 min

Record what you learned and what remains unclear.

The goal is not to minimize AI usage. The goal is to prevent AI from doing the thinking you need to develop.

### 3\. Reusable AI prompts

### Prompt A: Python tutor

Act as my Python programming tutor.

I want to understand the concept of [TOPIC].

Teach me progressively:
1. Explain the concept in plain language.
2. Explain why it exists and which problems it solves.
3. Show a small example.
4. Give me an exercise to solve independently.
5. Ask me questions to test my understanding.

Do not provide the complete solution to the exercise unless I explicitly request it.

Prioritize understanding, reasoning, and practical application over memorization.

### Prompt B: Socratic debugging

Act as a senior Python engineer helping me debug my code.

My goal is to understand the defect and fix it myself.

Rules:
- Do not rewrite my entire program.
- Do not immediately provide the solution.
- Ask questions that help me isolate the problem.
- Give one hint at a time.
- Explain the underlying Python behavior when necessary.
- Help me distinguish symptoms from root causes.
- Ask me to explain why my proposed fix works.

Here is my code and the observed behavior:

[INSERT CODE AND ERROR]

### Prompt C: Engineering code review

Act as a senior Python software engineer reviewing my implementation.

Review the code for:

1. Correctness and logical errors.
2. Edge cases and unexpected inputs.
3. Error handling.
4. Security vulnerabilities.
5. Performance concerns.
6. Readability and maintainability.
7. Type safety.
8. Test coverage.
9. Architectural weaknesses.

For every finding:
- Identify the affected code.
- Explain the problem.
- Explain the potential impact.
- Suggest an appropriate improvement.
- Provide a test that demonstrates the issue.

Do not assume the implementation is correct just because it executes successfully.

Separate confirmed defects from potential risks and suggestions.

Code:

[INSERT CODE]

### Prompt D: Test design

Act as a senior quality engineer.

Analyze the following Python function or module.

Design a test matrix covering:

- Normal inputs.
- Empty inputs.
- Missing values.
- Invalid types.
- Duplicates.
- Boundary conditions.
- Unexpected inputs.
- External dependency failures.
- Regression scenarios.

For every test, explain:
1. What behavior is being verified.
2. What result is expected.
3. Why the scenario matters.

Use pytest where appropriate.

Do not modify the implementation yet.

Code:

[INSERT CODE]

### Prompt E: Architecture challenge

Act as a principal software engineer.

Review the proposed Python application architecture.

Challenge the design rather than automatically agreeing with it.

Evaluate:
- Responsibilities and module boundaries.
- Dependency direction.
- Coupling and cohesion.
- Error propagation.
- Configuration ownership.
- Testability.
- Security.
- Extensibility.
- Operational reliability.

Identify unnecessary complexity and missing design decisions.

Compare viable alternatives and explain their trade-offs.

Do not introduce abstractions without a demonstrated need.

Architecture:

[INSERT DESIGN]

### Part 6. Build projects that demonstrate engineering ability

This is where the entire curriculum comes together.

I would avoid building ten unrelated beginner projects. Instead, build a smaller number of projects that increase in complexity and demonstrate different engineering competencies.

### Project progression

![🚀 Just finished building Python CLI Expense Tracker app! 🐍💸
This little app helps me log income and expenses, view summaries, delete transactions, and export data to CSV — all from the terminal… | Davit Mujirishvili](https://images.openai.com/static-rsc-4/FfSeQhdRAMFJgebgCz7f559hhQr7nn5cpbvgGt07K0eqREo-9bX7UuNtATFlR0g1aV_6tjTPwFRuWkpMrOMr0ai1wtupXqmu-Uawbb3A9he3Bs8Ki1VusF7OkqpK-0kiUnsJkMMbf4UjAA2tLwmrloYblxOgvUPyoABmz9MLNvb7fD5jdEsvqQmOW7EJ1Rxo?purpose=fullsize)

Project 1: Expense tracker CLI

Beginner

* Python fundamentals

* File handling

* Data structures

* Input validation

* Unit testing

Demonstrates: Basic programming ability.

![psutil · GitHub Topics · GitHub](https://images.openai.com/static-rsc-4/GF3Pe0qq8Gs5Nbc3-IEZLEL4G5rH-0KUCbFvLrXgj88Mgy5gsJqmRmoTkYBKryGzGgK4s1IJaQL9OIBlbVK34nO989CRUn_Ik16qHv83D5kCAftshP8P6_5HhJwl7DkPjxhavdhGLkflanQ4x3Yb2aXjWH0vZOwGszgOMKCShR8peogRv_5HNsj-273qQBnJ?purpose=fullsize)

Project 2: System monitoring tool

Intermediate

* Operating system interaction

* Process management

* Logging

* Configuration

* Error handling

Demonstrates: Automation and systems programming.

![FastAPI Path Operations for Teams - Other Models - SQLModel](https://images.openai.com/static-rsc-4/xQT6YnZ2QzMOZEzNpFJ7fd3EbnQIcAYBNIwC5jkWuaLvS76guEKoc_vRQfooWZRxvSlkoko8h0shVWKb6EZIWXJflSXnF2eqRe0XY7rg43plrhXyi-4VNZy2MmJ9BYoLlQH7MO3sWq44sxXdGPgfeWKV-v-8wipr2kiaU_09yv2SD4VUJ2IqbWOiyjtg276k?purpose=fullsize)

Project 3: Infrastructure management API

Intermediate

* FastAPI

* PostgreSQL

* Authentication

* API validation

* Integration testing

Demonstrates: Application and API engineering.

![My Journey to Automating a Weather Forecast ETL Pipeline with Apache Airflow | by Nur Yaumi | Medium](https://images.openai.com/static-rsc-4/YTEPrP6D3xbf5w-Fr1dqwvw4T-icYDPo119RLjDSoJkz3DvfOZ6oGRtnBmU1e-o2FkiRWeJoS_D3T_bkOHfrFKKRsBKAfjvCVodfHH_A2P3nriRNqUR47Y0bxuz7wC2P__1y67P9p7fg7J0RrWKUzW_ICoFVSbGqIldH3hTrkOhaeUS3b03ZNPRD0BlGUS1t?purpose=fullsize)

Project 4: Data processing pipeline

Advanced

* Data ingestion

* Data validation

* Transformation

* Scheduling

* Failure recovery

Demonstrates: Data engineering.

![Financial Content Assistant - Nilay Raut](https://images.openai.com/static-rsc-4/zi_vxcT3FoteD1j5PpHImGFxlGO0Sx_dFsFPCeQuwypJpk7D8UB-UPVjO5qphb0iIJeneyr-yl09P2PYfw3UJMVNhZh0u3WABIrZX6ZZMuGPRrU8M9iACug6r0oBKRhs9bssrROGlVg-HJZOUw6CF9U8zUolLXMXHR-_aW_rMnKQEmtzTdFDDwo2KeHEkeNQ?purpose=fullsize)

Project 5: AI-powered engineering assistant

Advanced

* LLM integration

* Retrieval

* API development

* Evaluation

* Security

Demonstrates: AI application engineering.

### Project 6: An integrated engineering platform

Capstone project

Build an engineering platform that brings together the skills from the previous projects.

For example:

Engineering Infrastructure Management Platform

Its responsibilities could include:

* Discovering infrastructure resources.

* Collecting system information.

* Validating configurations.

* Communicating with external APIs.

* Processing operational data.

* Generating reports.

* Exposing management APIs.

* Providing operational health information.

* Using AI to assist with documentation and troubleshooting.

![StackGen | Platform Overview](https://images.openai.com/static-rsc-4/CutHPBCJctGw9zQ-JRUHqci99hrTCKIVkxKwKwfM0yiqOfmMMzpf-6pGBPSHdYXRrZ218S4cCXPWicVhi1TUvKFr2_YDxkxa_DbTwAp3c9ZO36SeaBguPHI39ceJdA4VaaXt15ZYm6Wmkg9H4AAl1Nn4QDKZl5kJqRNgCeJPXrzrQRT3xoW-AgoTh5Xp_xw_?purpose=fullsize)

A possible architecture:

```text
                 Engineering Platform
                         |
          +--------------+--------------+
          |              |              |
      Automation       API Layer      Data Layer
          |              |              |
      Collectors      FastAPI       PostgreSQL
          |              |              |
          +--------------+--------------+
                         |
                  Processing Layer
                         |
              Validation and Reporting
                         |
                   AI Integration
                         |
                Evaluation and Review
```

This is an illustrative architecture, not a prescribed implementation. Start modularly and introduce distributed components only when requirements justify them.

You can also use projects from your existing engineering ecosystem as practical learning environments:

* Shell Config: Develop Python tooling for configuration validation, environment inspection, and automated testing.

* Engineer OS: Explore Python-based resource discovery, capability inspection, and integration adapters.

* Envo: Use Python to implement compiler components, configuration parsing, validation, resolution, and deterministic output generation.

These are particularly valuable because they involve real engineering constraints rather than artificial exercises.

### Part 7. Engineering standards for every project

I recommend establishing one consistent definition of done.

A project is not complete just because the main functionality works.

### Definition of done

Project completion checklist

0/19 complete

1. Requirements

Problem and expected behavior are documented.

Inputs, outputs, and constraints are defined.

Failure behavior is specified.

2. Implementation

Responsibilities are clearly separated.

Errors are handled deliberately.

Configuration is externalized where appropriate.

Dependencies are documented.

3. Testing

Unit tests cover core logic.

Integration tests cover important boundaries.

Missing and invalid inputs are tested.

Regression tests cover fixed defects.

4. Quality and security

Formatting and lint checks pass.

Static type checks are considered and configured.

Secrets are not committed.

Security-sensitive inputs are validated.

5. Delivery

README explains setup and usage.

Git history captures meaningful changes.

CI runs the relevant quality checks.

Known limitations are documented.

Reset checklist

One important distinction: passing this checklist is evidence of engineering discipline, not proof that the system is production-ready. Production readiness also depends on workload, threat model, deployment environment, operational requirements, and failure tolerance.

### Part 8. How to measure your progression

Do not measure progress by the number of courses completed or lines of code written.

Measure it by what you can independently demonstrate.

| Level | Competency             | Assessment                                   |
| ----- | ---------------------- | -------------------------------------------- |
| L0    | Environment            | Run and configure Python projects            |
| L1    | Fundamentals           | Write basic programs independently           |
| L2    | Problem-solving        | Solve unfamiliar programming problems        |
| L3    | Software design        | Build modular applications                   |
| L4    | Quality engineering    | Test and debug systematically                |
| L5    | Domain engineering     | Build APIs, automation, and pipelines        |
| L6    | Production engineering | Deploy, monitor, and maintain applications   |
| L7    | Engineering maturity   | Defend architectural and technical decisions |

### Advancement gates

Don't move to the next stage just because you have completed its lessons.

Move when you can:

* Implement the required functionality independently.

* Explain the concepts involved.

* Identify likely failure scenarios.

* Write tests that demonstrate expected behavior.

* Diagnose a defect without immediately asking AI for the answer.

* Explain why your implementation is appropriate.

* Recognize when your solution needs improvement.

### Part 9. Recommended learning schedule

A reasonable starting structure is a 24-week programme. This is a planning framework, not a guarantee of mastery.

### 24-week Python engineering programme

### 1

Weeks 1–2

Environment and Python foundations

Interpreter, tooling, syntax, data structures.

### 2

Weeks 3–4

Problem-solving

Functions, algorithms, exercises, independent implementation.

### 3

Weeks 5–6

Intermediate Python

OOP, typing, modules, project architecture.

### 4

Weeks 7–8

Testing and quality

pytest, debugging, regression, static analysis.

### 5

Weeks 9–11

Software and APIs

FastAPI, SQL, PostgreSQL, HTTP.

### 6

Weeks 12–14

DevOps automation

Processes, system monitoring, infrastructure integrations.

### 7

Weeks 15–17

Data engineering

Data ingestion, validation, transformation, pipelines.

### 8

Weeks 18–20

AI engineering

ML foundations, LLM APIs, RAG, evaluation.

### 9

Weeks 21–24

Capstone

Architecture, integration, testing, documentation, deployment.

My suggested weekly distribution:

* 40% implementation and independent practice.

* 20% learning concepts and documentation.

* 20% testing and debugging.

* 10% AI-assisted review.

* 10% technical documentation and reflection.

Adjust the schedule when a concept requires more practice. Understanding is more important than keeping pace.

### Part 10. The engineering mindset to retain

There are seven principles I would make non-negotiable throughout this journey.

* Understand before implementing. Define the problem before reaching for code.

* Prefer evidence over confidence. Test claims, including AI-generated claims.

* Build incrementally. Add complexity only when the current implementation is understood and stable.

* Design for failure. Assume inputs, dependencies, networks, and processes can fail.

* Keep changes verifiable. Use Git, automated tests, and meaningful commits.

* Document decisions. Explain why a design exists, not just what it does.

* Retain ownership. You are responsible for the code, even when AI produces it.

### Final recommendation

I would make Python your first language for this programme, but I would not make Python the entire objective.

The bigger objective is developing transferable engineering skills.

Once you understand problem decomposition, data structures, algorithms, testing, debugging, APIs, software architecture, and reliability, those skills transfer to Go, Rust, JavaScript, TypeScript, PowerShell, and other languages.

The real measure of an engineer in the AI era isn't how quickly they can produce code. It's how reliably they can turn requirements into working systems, identify incorrect results, and maintain those systems over time.

That is the capability this roadmap is designed to develop.
