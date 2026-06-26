# sample-analysis-project

A small **multi-language sample project** created for testing static analysis in SonarQube Cloud (staging).

It intentionally contains a variety of bugs, code smells, and fake secret-like
strings so that an analysis run produces findings to review. **None of the
secrets are real** — they are dummy strings for demo purposes only.

## Contents

| Path | Language | Seeded issues |
|------|----------|---------------|
| `src/app.js` | JavaScript | `==` vs `===`, deep nesting, dead code, unused vars, fake API key |
| `py/utils.py` | Python | zero-division, bare `except`, SQL string concat, unused import/var, fake password |
| `java/src/main/java/com/example/Sample.java` | Java | possible NPE, `==` on strings, empty catch, unused method, fake token |

## Analyzing

This repo includes a `sonar-project.properties`. Import it into SonarQube Cloud
and run the scanner, or import directly via the GitHub integration.
