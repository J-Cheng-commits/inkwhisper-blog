const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const postsDir = path.join(__dirname, 'posts');
const outputFile = path.join(__dirname, 'posts.json');

const files = fs.readdirSync(postsDir).filter(f => f.endsWith('.md'));

const posts = files.map(file => {
  const raw = fs.readFileSync(path.join(postsDir, file), 'utf8');
  const { data, content } = matter(raw);
  return {
    slug: file.replace('.md', ''),
    title: data.title || '未命名',
    date: data.date || '未填写日期',
    category: data.category || '未分类',
    excerpt: data.excerpt || content.slice(0, 100) + '...',
    body: content
  };
});

// 按日期降序排列（新文章在前）
posts.sort((a, b) => new Date(b.date) - new Date(a.date));

fs.writeFileSync(outputFile, JSON.stringify(posts, null, 2));
console.log(`✅ 已生成文章列表，共 ${posts.length} 篇`);