.PHONY: start stop build preview clean typecheck desktop

# Check JavaScript types
typecheck:
	npm run typecheck

# Start the Vite development server
start:
	npm run dev

# Stop the Vite development server
stop:
	-pkill -f "vite.*--host" || true
	-pkill -f "node.*vite" || true

# Build the production version
build:
	npm run build

# Preview the production build
preview:
	npm run preview

# Launch the Electron desktop application
desktop:
	npm run desktop

# Remove generated files
clean:
	rm -rf dist
