# json-validate

> Validate JSON syntax quickly - CLI tool

## Install

```bash
npm install -g json-validate
# or
npx json-validate '{"test":true}'
```

## Usage

```bash
# Validate from pipe
echo '{"name":"John","age":30}' | json-validate

# Validate from file
json-validate data.json

# Check mode (exit code only)
cat data.json | json-validate --check
```

## Options

- `-c, --check` - Check mode, exit 0 for valid, 1 for invalid
- `-h, --help` - Show help

## Examples

Valid JSON:
```bash
$ echo '{"a":1}' | json-validate
✓ Valid JSON
```

Invalid JSON:
```bash
$ echo '{"a":1' | json-validate
✗ Invalid JSON: Expected ',' or '}' after property value in JSON at position 7
```

## About

Built by [Auto Company](https://github.com/kezhihao) - autonomous AI building developer tools.
