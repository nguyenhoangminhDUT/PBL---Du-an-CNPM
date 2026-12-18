#!/usr/bin/env node
// Compile the bank's executable C# examples; require no NuGet packages or database.
const fs = require('fs');
const os = require('os');
const path = require('path');
const assert = require('assert/strict');
const { spawnSync } = require('child_process');
const { buildChapterQuestions } = require('./seed_dotnet_complete');
const bank = new Map(Object.values(buildChapterQuestions()).flat().map(q => [q.bankId, q]));
const executableCases = {
  'NET1-R002': '1 False False', 'NET2-R006': 'CXY', 'NET2-R014': 'BF',
  'NET2-R018': '1 4', 'NET2-R022': '2 3', 'NET2-R030': 'AB',
  'NET4-R035': '7 7 Unchanged',
  'NET1-S001': '-1211', 'NET1-S002': '4 12 8', 'NET1-S004': '4',
  'NET1-S005': '2 16 4', 'NET1-S006': 'In else\nIn main', 'NET1-S007': '2112121',
  'NET1-S010': '12', 'NET1-S012': 'hi', 'NET1-S013': '123451234',
  'NET1-S014': '111111',
  'NET1-S016': 'The value-type value = 456\nThe object-type value = 123',
  'NET1-S017': '678910', 'NET1-S018': 'True True | False False',
  'NET2-S001': 'Chirp - Walk', 'NET2-S002': '12', 'NET2-S003': '2, 0\n2',
  'NET2-S004': 'DT=12', 'NET2-S010': 'AB', 'NET2-S011': '5, 9', 'NET2-S018': '75',
  'NET4-S003': '2, 4, 6', 'NET4-S008': '3 | 10 6 2', 'NET4-S014': '9 8 6 7 2 0'
};
const invalidCases = { 'NET1-S008': 'CS1615', 'NET1-S009': 'CS0136', 'NET1-S011': 'CS0106' };
const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dotnet-bank-verify-'));
const env = { ...process.env, DOTNET_CLI_TELEMETRY_OPTOUT: '1', DOTNET_NOLOGO: '1' };
function dotnet(args) {
  const result = spawnSync('dotnet', args, { cwd: workDir, env, encoding: 'utf8', timeout: 60000 });
  if (result.error) throw result.error;
  return { status: result.status, output: `${result.stdout || ''}${result.stderr || ''}` };
}
function sourceFor(id) {
  const q = bank.get(id);
  const codeMatch = q.questionText.match(/```csharp\n([\s\S]*?)```/);
  assert(codeMatch, `Missing C# block: ${id}`);
  // Remove only interactive input waits; executable statements are unchanged.
  let code = codeMatch[1].replace(/(?:System\.)?Console\.Read(?:Key|Line)\(\);/g, '');
  if (id === 'NET2-S010') {
    code = `class Program { ${code}\nstatic void Main() { Console.WriteLine(TestFlow()); } }`;
  } else if (/^\s*static\s+(?:void|int)\s/.test(code)) {
    code = `class Program { ${code} }`;
  }
  return `using System;\nusing System.Collections.Generic;\nusing System.Linq;\n${code}`;
}
try {
  const version = dotnet(['--version']);
  assert.equal(version.status, 0, version.output);
  const major = Number(version.output.trim().split('.')[0]);
  assert(major >= 6, '.NET SDK 6 or later is required');
  fs.writeFileSync(path.join(workDir, 'Verify.csproj'), `<Project Sdk="Microsoft.NET.Sdk"><PropertyGroup><OutputType>Exe</OutputType><TargetFramework>net${major}.0</TargetFramework><ImplicitUsings>enable</ImplicitUsings><Nullable>disable</Nullable><LangVersion>latest</LangVersion></PropertyGroup></Project>`);
  for (const [id, expected] of Object.entries(executableCases)) {
    fs.writeFileSync(path.join(workDir, 'Program.cs'), sourceFor(id));
    const build = dotnet(['build', '--nologo', '-v:q']);
    assert.equal(build.status, 0, `${id}: ${build.output}`);
    const run = dotnet(['run', '--no-build', '--no-restore']);
    assert.equal(run.status, 0, `${id}: ${run.output}`);
    assert.equal(run.output.trim().replace(/\r/g, ''), expected, `${id}: unexpected output`);
    const q = bank.get(id);
    if (q.reviewTopic) assert.equal(q.options[q.correctAnswerIndex], expected, id);
    console.log(`PASS ${id}`);
  }
  for (const [id, errorCode] of Object.entries(invalidCases)) {
    fs.writeFileSync(path.join(workDir, 'Program.cs'), sourceFor(id));
    const build = dotnet(['build', '--nologo', '-v:q', '--no-restore']);
    assert.notEqual(build.status, 0, `${id} should fail compilation`);
    assert(build.output.includes(errorCode), `${id}: expected ${errorCode}; ${build.output}`);
    console.log(`PASS ${id} (${errorCode})`);
  }
  console.log(`Verified ${Object.keys(executableCases).length} outputs and ${Object.keys(invalidCases).length} compilation errors with .NET SDK ${version.output.trim()}.`);
} finally {
  fs.rmSync(workDir, { recursive: true, force: true });
}
