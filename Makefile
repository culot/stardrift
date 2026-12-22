# Use the project-local Node.js installation when available.
# Otherwise, fall back to the system PATH.
NODE_HOME ?= $(if $(wildcard $(HOME)/opt/node/bin/node),$(HOME)/opt/node)

ifneq ($(strip $(NODE_HOME)),)
PATH := $(NODE_HOME)/bin:$(PATH)
endif
export PATH

.PHONY: toolchain start stop build preview clean typecheck check sync desktop desktop-production package-linux

# Display the Node.js and npm versions used by the project
toolchain:
	@echo "Node.js: $$(node --version)"
	@echo "npm:     $$(npm --version)"
	@echo "Path:    $$(command -v node)"

# Check JavaScript types
typecheck:
	npm run typecheck

# Run all project validation checks
check: typecheck build

# Pull the latest commits from the tracked Git branch without creating a merge commit
sync:
	git pull --ff-only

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

# Build and launch the production desktop application
desktop-production:
	npm run desktop:production

# Package the Linux application as an AppImage
package-linux:
	npm run package:linux

# Remove generated files
clean:
	rm -rf dist
