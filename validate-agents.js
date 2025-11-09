#!/usr/bin/env node

/**
 * Agent Validation Script
 *
 * Validates all agent files in the repository to ensure they meet quality standards
 * for commercial deployment to SMB clients.
 *
 * Usage: node validate-agents.js
 *
 * Exit codes:
 * 0 - All agents pass validation
 * 1 - One or more agents fail validation
 */

const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

// Validation thresholds
const MIN_WORD_COUNT = 500;
const RECOMMENDED_WORD_COUNT = 800;
const MIN_EXAMPLES = 3;
const REQUIRED_YAML_FIELDS = ['name', 'description', 'color', 'tools'];
const VALID_COLORS = ['blue', 'green', 'red', 'yellow', 'purple', 'magenta', 'cyan', 'orange', 'pink', 'indigo', 'teal'];

// Results tracking
const results = {
  passed: [],
  failed: [],
  warnings: []
};

/**
 * Count words in a string
 */
function countWords(text) {
  return text.trim().split(/\s+/).filter(word => word.length > 0).length;
}

/**
 * Extract YAML frontmatter from markdown file
 */
function extractFrontmatter(content) {
  const frontmatterRegex = /^---\n([\s\S]*?)\n---/;
  const match = content.match(frontmatterRegex);

  if (!match) {
    return null;
  }

  try {
    return yaml.load(match[1]);
  } catch (error) {
    return { error: error.message };
  }
}

/**
 * Count examples in description field
 */
function countExamples(description) {
  if (!description) return 0;
  const exampleMatches = description.match(/<example>/g);
  return exampleMatches ? exampleMatches.length : 0;
}

/**
 * Check if examples have proper structure
 */
function validateExampleStructure(description) {
  if (!description) return { valid: true, issues: [] };

  const issues = [];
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

  return {
    valid: issues.length === 0,
    issues
  };
}

/**
 * Check for closing "Your goal is..." statement
 */
function hasGoalStatement(content) {
  // Remove frontmatter
  const withoutFrontmatter = content.replace(/^---\n[\s\S]*?\n---\n/, '');
  return /Your goal is /i.test(withoutFrontmatter);
}

/**
 * Validate a single agent file
 */
function validateAgent(filePath, relativePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const issues = [];
  const warnings = [];

  // Extract frontmatter
  const frontmatter = extractFrontmatter(content);

  if (!frontmatter) {
    issues.push('Missing or invalid YAML frontmatter');
    return { issues, warnings, valid: false };
  }

  if (frontmatter.error) {
    issues.push(`YAML parsing error: ${frontmatter.error}`);
    return { issues, warnings, valid: false };
  }

  // Check required fields
  REQUIRED_YAML_FIELDS.forEach(field => {
    if (!frontmatter[field]) {
      issues.push(`Missing required field: ${field}`);
    }
  });

  // Validate color
  if (frontmatter.color && !VALID_COLORS.includes(frontmatter.color)) {
    warnings.push(`Non-standard color: ${frontmatter.color}. Consider using: ${VALID_COLORS.join(', ')}`);
  }

  // Validate name format (kebab-case)
  if (frontmatter.name && !/^[a-z]+(-[a-z]+)*$/.test(frontmatter.name)) {
    warnings.push(`Name should be kebab-case: ${frontmatter.name}`);
  }

  // Count examples
  const exampleCount = countExamples(frontmatter.description);
  if (exampleCount < MIN_EXAMPLES) {
    issues.push(`Only ${exampleCount} examples (minimum ${MIN_EXAMPLES} required)`);
  }

  // Validate example structure
  const exampleValidation = validateExampleStructure(frontmatter.description);
  if (!exampleValidation.valid) {
    exampleValidation.issues.forEach(issue => issues.push(issue));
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
  if (!hasGoalStatement(content)) {
    issues.push('Missing closing "Your goal is..." statement');
  }

  // Check for tools specification
  if (frontmatter.tools) {
    const tools = frontmatter.tools.split(',').map(t => t.trim());
    if (tools.length === 0) {
      warnings.push('No tools specified');
    }
  }

  return {
    issues,
    warnings,
    valid: issues.length === 0,
    wordCount,
    exampleCount
  };
}

/**
 * Recursively find all .md files
 */
function findAgentFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);

  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      // Skip node_modules, .git, etc.
      if (!file.startsWith('.') && file !== 'node_modules') {
        findAgentFiles(filePath, fileList);
      }
    } else if (file.endsWith('.md') && file !== 'README.md') {
      fileList.push(filePath);
    }
  });

  return fileList;
}

/**
 * Main validation function
 */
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
    process.exit(1);
  } else {
    console.log('\n✅ ALL AGENTS PASSED VALIDATION\n');

    if (results.warnings.length > 0) {
      console.log('Note: Some agents have warnings that should be addressed:\n');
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
