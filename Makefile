.PHONY: build build-server build-cli clean

build: build-server build-cli

build-server:
	cd server && go build -o ../cli/bin/newspaper-server .

build-cli:
	cd cli && npm run build

clean:
	rm -f cli/bin/newspaper-server
	rm -rf cli/dist
