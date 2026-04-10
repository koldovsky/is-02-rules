# AGENTS.md: Excalidraw Project Context & Architecture

## Project Overview

**Excalidraw** is an open-source, collaborative drawing application that provides a virtual whiteboard with hand-drawn style graphics. It features real-time collaboration, end-to-end encryption, and comprehensive drawing tools.

### Quick Facts
- **Type**: Monorepo (Yarn workspaces)
- **Main Language**: TypeScript (strict mode)
- **Framework**: React 19 with hooks
- **Build System**: Vite
- **Package Distribution**: NPM (@excalidraw/excalidraw)
- **License**: MIT
- **Node Version**: ≥18.0.0
- **Test Runner**: Vitest

### Key URLs
- **Live App**: https://excalidraw.com
- **NPM Package**: https://www.npmjs.com/package/@excalidraw/excalidraw
- **Documentation**: https://docs.excalidraw.com
- **GitHub**: https://github.com/excalidraw/excalidraw
- **Blog**: https://plus.excalidraw.com/blog

---

## Architecture Overview

### Monorepo Structure

```
excalidraw/
├── excalidraw-app/          # Main web application
├── packages/
│   ├── common/              # Shared utilities and types
│   ├── element/             # Element definitions and operations
│   ├── excalidraw/          # Core library (published npm package)
│   ├── math/                # Mathematical utilities (geometry, transformations)
│   └── utils/               # General utilities
├── examples/                # Example integrations
│   ├── with-nextjs/         # Next.js integration example
│   └── with-script-in-browser/  # Standalone script example
├── dev-docs/                # Documentation site (Docusaurus)
└── firebase-project/        # Firebase configuration for E2E and Collab
```

### Core Components

#### 1. **excalidraw-app/** - Production Application
Main web application hosted at excalidraw.com. Features include:
- Real-time collaboration via WebSocket (Socket.io)
- End-to-end encryption using CRDT
- Firebase integration for data storage and authentication
- PWA support (works offline)
- i18n (Internationalization)
- Sentry error tracking

**Key Files**:
- `App.tsx` - Main application component
- `app-jotai.ts` - State management with Jotai
- `data/` - File and storage management
- `collab/` - Collaboration features
- `components/` - UI components
- `app-language/` - Language detection and switching

#### 2. **packages/excalidraw/** - Core Library
The main library (published to npm) that others can integrate:
- Canvas rendering engine
- Tool implementations (draw, erase, shapes, etc.)
- Element manipulation and transformations
- Export functionality (PNG, SVG, JSON)
- Undo/redo system

**Exports**:
- Default export: Main `Excalidraw` React component
- Named exports: Types, utilities, hooks
- Subpath exports: `@excalidraw/excalidraw/element`, `@excalidraw/excalidraw/math`, etc.

#### 3. **packages/element/** - Element System
Defines all drawable element types and operations:
- Rectangle, Circle, Diamond, Line, Freedraw, Text, Arrow
- Element properties: position, size, rotation, style, text
- Element operations: rotate, flip, align, bind, etc.
- Collision detection for selection

#### 4. **packages/math/** - Mathematical Types & Operations
Core math utilities:
- **Point type** (required to use for coordinates instead of `{ x, y }`)
- Vector operations
- Transformation matrices
- Geometry calculations (distance, angle, intersection)
- Rotation and scaling utilities

#### 5. **packages/common/** - Shared Utilities
Common types and utilities used across packages:
- Enums (tools, element types, etc.)
- Constants
- Shared type definitions
- Utility functions

#### 6. **packages/utils/** - General Utilities
General-purpose utilities:
- String manipulation
- Array operations
- LocalStorage helpers
- File handling

---

## Technology Stack

### Core Dependencies
```json
{
  "react": "19.0.0",
  "react-dom": "19.0.0",
  "typescript": "5.9.3",
  "vite": "5.0.12",
  "socket.io-client": "4.7.2",
  "firebase": "11.3.1",
  "jotai": "2.11.0",
  "@sentry/browser": "9.0.1"
}
```

### Development Tools
- **Bundler**: Vite (with WASM plugins)
- **Test Runner**: Vitest
- **Linter**: ESLint
- **Formatter**: Prettier
- **Type Checking**: TypeScript in strict mode
- **CSS Modules**: SCSS with `.module.scss` files
- **Icons**: SVG with vite-plugin-svgr
- **Git Hooks**: Husky with lint-staged

---

## Development Guidelines

### Coding Standards (from `.github/copilot-instructions.md`)

#### TypeScript
- ✅ Use TypeScript for all new code  
- ✅ Prefer no-allocation implementations
- ✅ Trade RAM for CPU efficiency when possible
- ✅ Use immutable data (`const`, `readonly`)
- ✅ Use optional chaining (`?.`) and nullish coalescing (`??`)

#### React
- ✅ Functional components with hooks only (no class components)
- ✅ Follow React hooks rules (top-level, not conditional)
- ✅ Keep components small and focused (<300 lines)
- ✅ Use CSS modules for styling

#### Naming Conventions
- **PascalCase**: Components, interfaces, type aliases
- **camelCase**: Variables, functions, methods
- **UPPER_SNAKE_CASE**: Constants

#### Error Handling
- ✅ Use try/catch for async operations
- ✅ Implement error boundaries for React components
- ✅ Always log errors with context

#### Types
- ✅ **ALWAYS** use `Point` type from `packages/math/src/types.ts` instead of `{ x, y }`
- ✅ Always include math types file in context for math-related code

---

## Cursor Rules Summary

The project defines 6 Cursor AI rules for structured guidance:

1. **React Functional Components & Hooks** - Component patterns and React best practices
2. **Canvas & Rendering Performance** - Canvas optimization techniques
3. **Type Safety & Immutability** - TypeScript strict mode and immutable patterns
4. **Collaborative State Management** - CRDT principles and sync handling
5. **Error Handling & Logging** - Exception management and debugging
6. **Testing & Code Quality** - Coverage targets and test patterns

See `.cursor/rules/` for detailed verification sections.

---

## Custom Cursor Commands

Two custom commands to assist AI agents:

### "Verify Collab & E2E"
Validates collaborative features and end-to-end encryption implementation:
- State management with unique IDs and timestamps
- Encryption of sensitive data
- Error handling for network failures
- Undo/redo history tracking
- Conflict resolution for concurrent edits

### "Optimize Canvas Rendering"
Identifies and fixes canvas rendering performance issues:
- Unnecessary re-renders or redraws
- Missing requestAnimationFrame or batching
- Event handler optimization (debounce/throttle)
- Layout thrashing detection
- Memory usage advice

---

## Key Features & Implementation Areas

### 1. Real-Time Collaboration
**Location**: `excalidraw-app/collab/`
- WebSocket connection via Socket.io
- State synchronization with remote peers
- Conflict resolution for concurrent edits
- Presence awareness (who's drawing where)

**Implementation Pattern**:
```typescript
// State includes timestamps and unique IDs for CRDT
interface ExcalidrawElement {
  id: string;
  timestamp: number;
  // ... other properties
}
```

### 2. End-to-End Encryption
**Location**: `excalidraw-app/data/`
- Encryption for collaboration data
- Local encryption for file storage
- Key management

### 3. Canvas Rendering Engine
**Location**: `packages/excalidraw/` (rendering logic)
- **Performance Critical**: Uses `requestAnimationFrame`
- Batch DOM updates
- Debounce/throttle mouse events
- Canvas context caching

### 4. Element System
**Location**: `packages/element/`
- Element types: Rectangle, Circle, Diamond, Line, Freedraw, Text, Arrow
- Element properties and transformations
- Binding logic (arrows connecting shapes)

### 5. File & Storage Management
**Location**: `excalidraw-app/data/`
- LocalStorage for offline mode
- Firebase for cloud sync
- Export formats: PNG, SVG, JSON (.excalidraw)

### 6. Undo/Redo System
**Location**: State management with Jotai
- History stack tracking
- Collaborative-aware undo (doesn't undo remote edits)

---

## Development Workflow

### Setup & Running Locally
```bash
# Install dependencies
yarn install

# Start development server
yarn start

# Run tests
yarn test:app

# Build for production
yarn build:app

# Run type checking
yarn tsc

# Format code
yarn prettier

# Lint
yarn lint
```

### Testing
- **Unit Tests**: `vitest`
- **Target Coverage**: >80% on critical paths
- **Test Patterns**: Arrange-Act-Assert
- **Mocking**: Mock WebSocket, Firebase, Encryption

### Git Workflow
- **Pre-commit**: Husky hooks run linting and formatting
- **Branch naming**: Descriptive names (e.g., `feature/collab-sync`, `fix/canvas-perf`)
- **Commit messages**: Clear, reference issue numbers
- **PRs**: Include test coverage and performance metrics

---

## Common Development Tasks

### Adding a New Shape Type
1. Define element type in `packages/element/`
2. Add rendering logic in canvas system
3. Add toolbar UI in `excalidraw-app/components/`
4. Update selection and transformation handlers
5. Add tests for new element operations
6. Document in dev-docs

### Fixing Collaboration Issues
1. Check for proper ID/timestamp usage (Rule #4)
2. Verify encryption is applied before transmission
3. Test concurrent edits using DevTools network throttling
4. Check undo/redo doesn't break remote state
5. Use "Verify Collab & E2E" custom command

### Optimizing Canvas Performance
1. Profile using Chrome DevTools Performance tab
2. Identify frame drops and main thread blocking
3. Apply batching and debouncing patterns
4. Use "Optimize Canvas Rendering" custom command
5. Validate 60fps target is met

---

## File Organization Best Practices

### Component Files
- One component per file (unless small related components)
- Always include `.module.scss` for styles
- Use TypeScript interfaces for props
- Memoize with `React.memo` if needed for performance

### Utility Files
- Group related functions in modules
- Export types alongside implementations
- Use barrel exports (`index.ts`) for public APIs

### Test Files
- Co-locate tests next to implementation: `Component.test.tsx`
- Use descriptive test names
- Mock external dependencies

---

## Dependencies & Integrations

### External Services
- **Firebase**: Authentication, Firestore, Storage
- **Socket.io**: Real-time WebSocket communication
- **Sentry**: Error tracking and monitoring

### Key Libraries
- **Jotai**: Primitive and flexible state management
- **i18next**: Internationalization
- **SVG Support**: vite-plugin-svgr
- **QR Code**: uqr library

---

## Performance Targets

- **Canvas FPS**: 60fps (minimum 50fps during interactions)
- **UI Responsiveness**: <100ms for user actions
- **Memory**: <200MB for typical drawings
- **Bundle Size**: Keep main bundle under 500KB gzipped
- **Collaboration Latency**: <200ms for remote updates

---

## Common Pitfalls & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| Stuttering canvas | Unoptimized render loop | Use `requestAnimationFrame`, batch updates |
| Collaboration conflicts | Missing timestamps | Always include `timestamp` and `id` fields |
| Memory leaks | Unmounted component effects | Use cleanup functions in `useEffect` |
| Type errors | Using `any` type | Use proper interfaces, check types.ts |
| Slow collaboration | Extra network calls | Batch updates, throttle syncs |
| CSS class conflicts | No CSS modules | Always use `.module.scss` import |

---

## Onboarding Checklist for New Contributors

- [ ] Clone repository and run `yarn install`
- [ ] Run `yarn start` and test drawing features
- [ ] Read this AGENTS.md file
- [ ] Review `.cursor/rules/` for development guidelines
- [ ] Run `yarn test:app` to verify setup
- [ ] Create a test branch and make a small change
- [ ] Read CONTRIBUTING.md for PR guidelines
- [ ] Familiarize with dev-docs (architecture diagrams)
- [ ] Join Discord for questions: https://discord.gg/UexuTaE

---

## Resources & References

### Documentation
- [Excalidraw Docs](https://docs.excalidraw.com)
- [Contributing Guide](https://docs.excalidraw.com/docs/introduction/contributing)
- [Development Guide](https://docs.excalidraw.com/docs/introduction/development)
- [API Documentation](https://docs.excalidraw.com/docs/@excalidraw/excalidraw/installation)

### Community
- [Discord Server](https://discord.gg/UexuTaE)
- [GitHub Issues](https://github.com/excalidraw/excalidraw/issues)
- [Twitter @excalidraw](https://twitter.com/excalidraw)

### Related Projects
- [Excalidraw+ Blog](https://plus.excalidraw.com/blog)
- [Excalidraw+ Features](https://plus.excalidraw.com)
- [GitHub Repository](https://github.com/excalidraw/excalidraw)

---

## AI Assistant Context Instructions

When helping with Excalidraw development:

1. **Always reference Cursor rules** - Guide users to relevant `.cursor/rules/` files
2. **Use Point type** - Never suggest `{ x, y }`, always use `Point` from `packages/math/`
3. **Performance first** - Suggest optimizations for canvas and collaboration code
4. **Type safety** - Enforce strict TypeScript; no `any` types
5. **Test coverage** - After code changes, offer to run `yarn test:app`
6. **Error context** - When logging errors, include component name, action, and state
7. **Immutability** - Always use immutable updates, never mutate state directly
8. **Collaborative awareness** - Check CRDT patterns when handling multi-user features

---

**Last Updated**: April 10, 2026  
**Version**: 1.0  
**Maintainer**: Excalidraw Development Team
