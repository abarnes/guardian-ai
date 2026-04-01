#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TEST_DIR="/tmp/guardian-test-$$"

echo "Creating fresh test project at $TEST_DIR"
rm -rf "$TEST_DIR"
mkdir -p "$TEST_DIR"
cd "$TEST_DIR"

git init
git remote add origin git@github.com:abarnes/guardian-test.git

echo ""
echo "Running guardian-ai init..."
echo ""

npx tsx "$REPO_ROOT/src/index.ts" init

echo ""
echo "Generated files:"
find . -not -path './.git/*' -not -path './.git' -type f | sort

echo ""
echo "Test directory: $TEST_DIR"
echo "To clean up: rm -rf $TEST_DIR"
