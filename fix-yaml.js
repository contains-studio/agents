#!/usr/bin/env node

/**
 * Fix YAML Formatting Script
 *
 * Converts description fields to use proper YAML literal block scalars
 * to handle multi-line content with examples correctly.
 */

const fs = require('fs');
const path = require('path');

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

function fixYamlFormatting(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');

  // Check if it has YAML frontmatter
  if (!content.startsWith('---\n')) {
    return false;
  }

  // Extract frontmatter and content
  const parts = content.split('\n---\n');
  if (parts.length < 2) {
    return false;
  }

  const frontmatterLines = parts[0].replace(/^---\n/, '').split('\n');
  const restOfContent = parts.slice(1).join('\n---\n');

  // Rebuild frontmatter with proper formatting
  const newFrontmatter = [];
  let inDescription = false;
  let descriptionContent = '';

  frontmatterLines.forEach(line => {
    if (line.startsWith('description:')) {
      inDescription = true;
      descriptionContent = line.substring('description:'.length).trim();
      return;
    }

    if (inDescription && (line.startsWith('color:') || line.startsWith('tools:'))) {
      // End of description, write it out as literal block scalar
      newFrontmatter.push('description: >');
      // Unescape the \n\n and format properly
      const unescaped = descriptionContent.replace(/\\n\\n/g, '\n\n  ').replace(/\\n/g, '\n  ');
      const indented = '  ' + unescaped.split('\n').join('\n  ');
      newFrontmatter.push(indented);
      newFrontmatter.push(line);
      inDescription = false;
      return;
    }

    if (inDescription) {
      descriptionContent += line;
    } else {
      newFrontmatter.push(line);
    }
  });

  // If description was last field
  if (inDescription) {
    newFrontmatter.push('description: >');
    const unescaped = descriptionContent.replace(/\\n\\n/g, '\n\n  ').replace(/\\n/g, '\n  ');
    const indented = '  ' + unescaped.split('\n').join('\n  ');
    newFrontmatter.push(indented);
  }

  const newContent = '---\n' + newFrontmatter.join('\n') + '\n---\n' + restOfContent;

  fs.writeFileSync(filePath, newContent, 'utf8');
  return true;
}

const rootDir = __dirname;
const agentFiles = findAgentFiles(rootDir);

console.log(`Found ${agentFiles.length} agent files to process\n`);

let fixed = 0;
agentFiles.forEach(filePath => {
  const relativePath = path.relative(rootDir, filePath);
  if (fixYamlFormatting(filePath)) {
    console.log(`✅ Fixed: ${relativePath}`);
    fixed++;
  } else {
    console.log(`⏭️  Skipped: ${relativePath}`);
  }
});

console.log(`\n✨ Fixed ${fixed} files`);
