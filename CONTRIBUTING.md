# Contributing to Rock Automations

Thank you for your interest in contributing to **Rock Automations**! Whether you're reporting a bug, improving documentation, or proposing a new automation module, your help makes the platform better for everyone.

## Getting Started

1. **Fork** the repository on GitHub.
2. **Clone** your fork locally:
   ```bash
   git clone https://github.com/aureus-abhi/Rock-Automations.git
   cd Rock-Automations
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Configure environment variables**:
   Copy `.env.production.example` to `.env.local` and fill in development values (never commit `.env.local` or real API keys).
5. **Start the development server**:
   ```bash
   npm run dev
   ```

## Before Opening a Pull Request

- Ensure `npm run build` and `npm run lint` complete cleanly without errors.
- Never commit `.env*` files, API secrets, database files with personal data, or hardcoded credentials.
- Keep UI changes aligned with the Obsidian (`#07090E`) & Cyber Gold (`#F59E0B`) design system.
- Include clear screenshots or steps to verify your changes.

## Need Help or Custom Automation?

- Website: [rockautomations.in](https://www.rockautomations.in)
- Email: `rockautomations@gmail.com`
