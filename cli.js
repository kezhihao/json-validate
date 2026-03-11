#!/usr/bin/env node

function validateJson(input) {
  try {
    JSON.parse(input);
    return { valid: true };
  } catch (e) {
    return { valid: false, error: e.message };
  }
}

function main() {
  const args = process.argv.slice(2);

  if (args.includes('-h') || args.includes('--help')) {
    console.log(`
json-validate - Validate JSON syntax

Usage: json-validate [options] [file]

Options:
  -c, --check      Check and exit with code
  -h, --help       Show this help message

Examples:
  echo '{"a":1}' | json-validate
  json-validate data.json
  cat data.json | json-validate --check
`);
    return;
  }

  const check = args.includes('-c') || args.includes('--check');

  let input = '';
  process.stdin.on('data', chunk => input += chunk);
  process.stdin.on('end', () => {
    if (!input.trim()) {
      console.error('No input received');
      process.exit(1);
    }

    const result = validateJson(input);

    if (check) {
      if (result.valid) {
        process.exit(0);
      } else {
        console.error(`Invalid JSON: ${result.error}`);
        process.exit(1);
      }
    } else {
      if (result.valid) {
        console.log('✓ Valid JSON');
      } else {
        console.error(`✗ Invalid JSON: ${result.error}`);
        process.exit(1);
      }
    }
  });
}

main();
