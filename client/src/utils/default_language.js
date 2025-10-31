export const DEFAULT_CODE = {
  javascript: `// JavaScript Example
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

console.log("Factorial of 5 is: " + factorial(5));

// Array operations
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log("Doubled numbers:", doubled);`,

  php: `<?php
// PHP Example
function factorial($n) {
  if ($n === 0 || $n === 1) return 1;
  return $n * factorial($n - 1);
}

echo "Factorial of 5 is: " . factorial(5) . "\\n";

// Array operations
$numbers = [1, 2, 3, 4, 5];
$doubled = array_map(function($n) {
  return $n * 2;
}, $numbers);

echo "Doubled numbers: " . implode(', ', $doubled) . "\\n";

// Current time
echo "Current time: " . date('Y-m-d H:i:s') . "\\n";
?>`,
};
