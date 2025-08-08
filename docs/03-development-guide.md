# Development Guide

## Setup Instructions

### Prerequisites
- Node.js (Latest LTS version)
- npm or yarn
- Git

### Installation
1. Clone the repository
```bash
git clone [repository-url]
cd word-cloud
```

2. Install dependencies
```bash
npm install
# or
yarn install
```

3. Start development server
```bash
npm start
# or
yarn start
```

## Development Workflow

### Code Style
- Follow TypeScript best practices
- Use functional components with hooks
- Implement proper type definitions
- Follow SCSS/CSS BEM naming convention

### Testing
- Write unit tests for all components
- Test utilities and hooks separately
- Ensure proper coverage of edge cases
- Run tests before committing:
```bash
npm test
# or
yarn test
```

### Git Workflow
1. Create feature branch from main
2. Implement changes with proper testing
3. Create pull request with description
4. Address review comments
5. Merge after approval

## Building for Production
```bash
npm run build
# or
yarn build
```

The production build will be created in the `build` directory.

## Deployment
- Verify all tests pass
- Run build process
- Deploy static files to hosting service
- Verify deployment in supported browsers
