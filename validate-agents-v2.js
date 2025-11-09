#!/usr/bin/env node

/**
 * Agent Validation Script V2
 *
 * Uses regex-based validation to avoid YAML parsing issues with complex description fields
 */

const fs = require('fs');
const path = require('path');

// Validation thresholds
const MIN_WORD_COUNT = 500;
const RECOMMENDED_WORD_COUNT = 800;
const MIN_EXAMPLES = 3;
const REQUIRED_FIELDS = ['name', 'description', 'color', 'tools'];
const VALID_COLORS = ['blue', 'green', 'red', 'yellow', 'purple', 'magenta', 'cyan', 'orange', 'pink', 'indigo', 'teal'];

const results = {
  passed: [],
  failed: [],
  warnings: []
};

function countWords(text) {
  return text.trim().split(/\s+/).filter(word => word.length > 0).length;
}

function extractField(content, fieldName) {
  const regex = new RegExp(`^${fieldName}:\\s*(.*)$`, 'm');
  const match = content.match(regex);
  return match ? match[1].trim() : null;
}

function validateAgent(filePath, relativePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const issues = [];
  const warnings = [];

  // Check for YAML frontmatter
  if (!content.startsWith('---\n')) {
    issues.push('Missing YAML frontmatter (must start with ---)');
    return { issues, warnings, valid: false };
  }

  // Extract frontmatter
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/);
  if (!frontmatterMatch) {
    issues.push('Invalid YAML frontmatter format');
    return { issues, warnings, valid: false };
  }

  const frontmatter = frontmatterMatch[1];

  // Check required fields
  REQUIRED_FIELDS.forEach(field => {
    const value = extractField(frontmatter, field);
    if (!value) {
      issues.push(`Missing required field: ${field}`);
    }
  });

  // Extract and validate specific fields
  const name = extractField(frontmatter, 'name');
  const description = extractField(frontmatter, 'description');
  const color = extractField(frontmatter, 'color');
  const tools = extractField(frontmatter, 'tools');

  // Validate name format (kebab-case)
  if (name && !/^[a-z]+(-[a-z]+)*$/.test(name)) {
    warnings.push(`Name should be kebab-case: ${name}`);
  }

  // Validate color
  if (color && !VALID_COLORS.includes(color)) {
    warnings.push(`Non-standard color: ${color}. Recommended: ${VALID_COLORS.join(', ')}`);
  }

  // Count examples in description
  let exampleCount = 0;
  if (description) {
    const exampleMatches = description.match(/<example>/g);
    exampleCount = exampleMatches ? exampleMatches.length : 0;

    if (exampleCount < MIN_EXAMPLES) {
      issues.push(`Only ${exampleCount} examples (minimum ${MIN_EXAMPLES} required)`);
    }

    // Check for example structure
    const examples = description.split('<example>').slice(1);
    examples.forEach((example, index) => {
      const exampleNum = index + 1;
      if (!example.includes('Context:')) {
        issues.push(`Example ${exampleNum} missing Context`);
      }
      if (!example.includes('user:')) {
        issues.push(`Example ${exampleNum} missing user dialogue`);
      }
      if (!example.includes('assistant:')) {
        issues.push(`Example ${exampleNum} missing assistant dialogue`);
      }
      if (!example.includes('<commentary>')) {
        issues.push(`Example ${exampleNum} missing commentary`);
      }
    });
  }

  // Check tools
  if (tools) {
    const toolList = tools.split(',').map(t => t.trim()).filter(t => t.length > 0);
    if (toolList.length === 0) {
      warnings.push('No tools specified');
    }
  }

  // Count system prompt words
  const systemPromptStart = content.indexOf('---', 3) + 4;
  const systemPrompt = content.substring(systemPromptStart);
  const wordCount = countWords(systemPrompt);

  if (wordCount < MIN_WORD_COUNT) {
    issues.push(`System prompt only ${wordCount} words (minimum ${MIN_WORD_COUNT})`);
  } else if (wordCount < RECOMMENDED_WORD_COUNT) {
    warnings.push(`System prompt ${wordCount} words (recommended ${RECOMMENDED_WORD_COUNT}+)`);
  }

  // Check for goal statement
  if (!/Your goal is /i.test(systemPrompt)) {
    issues.push('Missing closing "Your goal is..." statement');
  }

  return {
    issues,
    warnings,
    valid: issues.length === 0,
    wordCount,
    exampleCount
  };
}

function findAgentFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);

  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      if (!file.startsWith('.') && file !== 'node_modules') {
        findAgentFiles(filePath, fileList);
      }
    } else if (file.endsWith('.md') && file !== 'README.md') {
      fileList.push(filePath);
    }
  });

  return fileList;
}

function validateAll() {
  const rootDir = __dirname;
  const agentFiles = findAgentFiles(rootDir);

  console.log('🔍 Agent Validation Report\n');
  console.log(`Found ${agentFiles.length} agent files\n`);
  console.log('='.repeat(80) + '\n');

  agentFiles.forEach(filePath => {
    const relativePath = path.relative(rootDir, filePath);
    const validation = validateAgent(filePath, relativePath);

    if (validation.valid) {
      results.passed.push(relativePath);
      console.log(`✅ ${relativePath}`);

      if (validation.warnings.length > 0) {
        results.warnings.push({
          file: relativePath,
          warnings: validation.warnings
        });
        validation.warnings.forEach(warning => {
          console.log(`   ⚠️  ${warning}`);
        });
      }

      console.log(`   📊 ${validation.wordCount} words, ${validation.exampleCount} examples`);
    } else {
      results.failed.push({
        file: relativePath,
        issues: validation.issues,
        warnings: validation.warnings
      });
      console.log(`❌ ${relativePath}`);
      validation.issues.forEach(issue => {
        console.log(`   ❌ ${issue}`);
      });
      validation.warnings.forEach(warning => {
        console.log(`   ⚠️  ${warning}`);
      });
    }

    console.log('');
  });

  // Summary
  console.log('='.repeat(80));
  console.log('\n📈 Summary\n');
  console.log(`✅ Passed: ${results.passed.length}`);
  console.log(`❌ Failed: ${results.failed.length}`);
  console.log(`⚠️  Warnings: ${results.warnings.length}`);

  if (results.failed.length > 0) {
    console.log('\n❌ VALIDATION FAILED\n');
    console.log('The following agents need attention:\n');
    results.failed.forEach(({ file, issues }) => {
      console.log(`  ${file}:`);
      issues.forEach(issue => console.log(`    - ${issue}`));
    });
    console.log('');
    process.exit(1);
  } else {
    console.log('\n✅ ALL AGENTS PASSED VALIDATION\n');

    if (results.warnings.length > 0) {
      console.log('Note: Some agents have warnings to address:\n');
      results.warnings.forEach(({ file, warnings }) => {
        console.log(`  ${file}:`);
        warnings.forEach(warning => console.log(`    - ${warning}`));
      });
    }

    process.exit(0);
  }
}

// Run validation
validateAll();
