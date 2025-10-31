import { VM } from "vm2";

export async function executeJavaScript(code) {
  const vm = new VM({
    timeout: 5000,
    sandbox: {
      console: {
        log: (...args) => args.join(' ')
      }
    }
  });

  try {
    // Wrap code to capture console.log output
    const wrappedCode = `
      const output = [];
      const originalLog = console.log;
      console.log = (...args) => {
        output.push(args.join(' '));
        originalLog(...args);
      };
      
      try {
        ${code}
      } catch (error) {
        output.push('Error: ' + error.message);
      }
      
      output.join('\\n');
    `;

    const result = vm.run(wrappedCode);
    return { output: result || 'Code executed successfully', error: null };
  } catch (error) {
    return { output: null, error: error.message };
  }
}
