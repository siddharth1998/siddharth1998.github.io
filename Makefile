.DEFAULT_GOAL := help

PORT := 8047

.PHONY: help serve deploy push status

help: ## Show available commands
	@echo ""
	@echo "  make serve    Start local dev server on http://localhost:$(PORT)"
	@echo "  make deploy   Push current branch to prod (GitHub Pages)"
	@echo "  make push     Push current branch to origin"
	@echo "  make status   Show git status"
	@echo ""

serve: ## Start local development server
	python -m http.server $(PORT)

deploy: ## Deploy to production (git push prod main)
	git push prod main

push: ## Push current branch to origin
	git push origin HEAD

status: ## Show git status
	git status
