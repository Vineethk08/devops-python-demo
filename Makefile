.PHONY: setup run lint test docker-build docker-run

setup:
	python3 -m venv .venv && . .venv/bin/activate && pip install -r requirements-dev.txt

run:
	. .venv/bin/activate && python app.py

lint:
	. .venv/bin/activate && flake8 .

test:
	. .venv/bin/activate && pytest -q

docker-build:
	docker build -t devops-python-demo:latest .

docker-run:
	docker run --rm -p 8000:8000 devops-python-demo:latest
