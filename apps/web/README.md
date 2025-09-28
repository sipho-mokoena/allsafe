# AllSafe Web App with shadcn/ui

This Next.js app uses shadcn/ui components for building the user interface.

## Setup

shadcn/ui has been configured in this project with the following structure:

- Components are located in `components/ui/`
- Utilities are in `lib/utils.ts`
- Configuration is in `components.json`
- Tailwind CSS is configured in `tailwind.config.js` and `app/globals.css`

## Adding New Components

To add new shadcn/ui components, run the following command from the `apps/web` directory:

```bash
pnpm dlx shadcn@latest add <component-name>
```

For example:
```bash
pnpm dlx shadcn@latest add alert-dialog
```

## Available Components

The following components have been added:
- Button
- Card

## Usage

Import components like this:

```tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
```

## Development

Run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.