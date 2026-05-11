# Contributing to MYND Synchron

First off, thank you for considering contributing to MYND Synchron! It's people like you that make MYND Synchron such a great tool.

## 📋 Code of Conduct

By participating in this project, you are expected to uphold our Code of Conduct. Please report unacceptable behavior to the project maintainers.

## 🤝 How Can I Contribute?

### Reporting Bugs

This section guides you through submitting a bug report. Following these guidelines helps maintainers and the community understand your report, reproduce the behavior, and find related reports.

**Before Submitting A Bug Report:**
- Check the [issues](https://github.com/yethikrishna/mynd-synchron/issues) for duplicates
- Update to the latest version
- Clearly describe the issue with reproduction steps

**How Do I Submit A Good Bug Report?**

Use the bug report template and include:
- **Clear title** describing the issue
- **Detailed steps** to reproduce
- **Expected behavior** description
- **Actual behavior** description
- **Screenshots** if applicable
- **Environment details** (OS, browser, versions)

### Suggesting Enhancements

This section guides you through submitting an enhancement suggestion, including completely new features and minor improvements to existing functionality.

**Before Submitting An Enhancement Suggestion:**
- Check if there's already a similar suggestion
- Check if it's already implemented

**How Do I Submit A Good Enhancement Suggestion?**

Use the feature request template and include:
- **Clear title** for the suggestion
- **Detailed description** of the proposed feature
- **Use cases** explaining who would benefit
- **Possible implementations** (optional)

### Pull Requests

#### Pull Request Process

1. **Fork the repo** and create your branch from `main`
2. **Make your changes** following our style guides
3. **Add tests** for new features or bug fixes
4. **Ensure the test suite passes**
5. **Update documentation** as needed
6. **Submit your PR** using the PR template

#### Pull Request Guidelines

- **Create topic branches** - Don't ask to pull from your main branch
- **One feature per PR** - Multiple unrelated changes should be separate PRs
- **Keep it small** - Large PRs are hard to review
- **Write good commit messages**
- **Reference issues** - Link to related issues in your PR description

---

## 🛠️ Development Setup

### Prerequisites

- Node.js 20+
- Rust 1.75+
- PostgreSQL 14+
- Redis 7+

### Setting Up Development Environment

```bash
# Clone your fork
git clone https://github.com/your-username/mynd-synchron.git
cd mynd-synchron

# Set up environment
cp .env.example .env
# Edit .env with your local configuration

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install

# Build Rust engine
cd ../engine
cargo build
```

### Running Locally

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev

# Run tests
cd backend && npm test
cd engine && cargo test
```

---

## 📝 Style Guides

### Git Commit Messages

- Use the present tense ("Add feature" not "Added feature")
- Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters or less
- Reference issues and pull numbers after the first line
- Consider starting the commit message with an applicable emoji:
  - 🎨 `:art:` when improving the format/structure of the code
  - 🐛 `:bug:` when fixing a bug
  - ✨ `:sparkles:` when adding a new feature
  - 📝 `:memo:` when writing docs
  - 🔥 `:fire:` when removing code or files
  - ✅ `:white_check_mark:` when adding tests
  - 🔒 `:lock:` when dealing with security

### TypeScript Style Guide

We use ESLint with TypeScript support. Follow these rules:

- Use TypeScript for all new code
- Prefer `const` over `let`, avoid `var`
- Use arrow functions for callbacks
- Use meaningful variable names
- Add JSDoc comments for public APIs
- Keep functions small and focused

**Example:**
```typescript
/**
 * Synchronizes context between two applications
 * @param context - The sync context
 * @returns Promise resolving to synced context
 */
async function syncContext(context: SyncContext): Promise<SyncContext> {
  // Implementation
}
```

### Rust Style Guide

We follow the official Rust style guidelines enforced by `rustfmt`.

- Run `cargo fmt` before committing
- Run `cargo clippy` and fix warnings
- Use meaningful error types with `thiserror`
- Prefer `impl Trait` for return types
- Document public APIs with rustdoc

**Example:**
```rust
/// Synchronizes context between two applications
///
/// # Arguments
///
/// * `context` - The sync context
///
/// # Errors
///
/// Returns `SyncError` if synchronization fails
pub async fn sync(context: SyncContext) -> Result<SyncContext, SyncError> {
    // Implementation
}
```

### CSS / Tailwind Style Guide

- Use Tailwind utility classes
- Keep components responsive
- Follow the existing color scheme
- Use semantic class names for custom CSS
- Maintain accessibility (a11y) standards

---

## ✅ Testing

### Writing Tests

**Frontend:**
- Write unit tests for utility functions
- Write integration tests for complex components
- Use React Testing Library

**Backend:**
- Write unit tests for services and utilities
- Write integration tests for API endpoints
- Test edge cases and error conditions

**Rust Engine:**
- Write unit tests for all public functions
- Write integration tests for sync workflows
- Benchmark performance-critical code

### Running Tests

```bash
# Frontend tests
cd frontend
npm test

# Backend tests
cd backend
npm test

# Rust tests
cd engine
cargo test

# Rust benchmarks
cd engine
cargo bench
```

---

## 📚 Documentation

- Update the `README.md` with details of changes
- Update the `API.md` for any API changes
- Update the `ARCHITECTURE.md` for design changes
- Add inline documentation for new functions
- Include code examples in documentation

---

## 🏷️ Labels

We use labels to organize and prioritize issues:

| Label | Purpose |
|-------|---------|
| `bug` | Confirmed bugs or reports that are very likely to be bugs |
| `enhancement` | Feature requests |
| `documentation` | Improvements or additions to documentation |
| `good first issue` | Good for newcomers |
| `help wanted` | Extra attention is needed |
| `performance` | Performance related |
| `security` | Security related |
| `wontfix` | The team has decided not to fix this |

---

## 🔄 Release Process

1. Update `CHANGELOG.md` with version notes
2. Update version numbers in package files
3. Create a release branch
4. Run full test suite
5. Create and merge PR
6. Create GitHub release with changelog
7. Deploy to production

---

## ❓ Where Can I Ask for Help?

- **GitHub Discussions** - For general questions and discussions
- **GitHub Issues** - For bugs and feature requests
- **Pull Request Reviews** - For code-specific questions

---

## 🙏 Recognition

Contributors will be recognized in:
- The CONTRIBUTORS file
- Release notes
- Our GitHub README contributors section

---

## 📜 License

By contributing, you agree that your contributions will be licensed under the project's MIT License.

---

Thank you for contributing to MYND Synchron! 🎉
