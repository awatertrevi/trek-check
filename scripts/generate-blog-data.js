import { readdirSync, readFileSync, writeFileSync } from 'fs'
import { join } from 'path'
import matter from 'gray-matter'

const generateBlogData = () => {
  try {
    const blogDir = join(process.cwd(), 'pages/blog')
    const files = readdirSync(blogDir)
    
    const blogPosts = files
      .filter(file => file.endsWith('.vue') && file !== 'index.vue')
      .map(file => {
        const filePath = join(blogDir, file)
        const content = readFileSync(filePath, 'utf-8')
        
        // Extract metadata from frontmatter or fallback to content parsing
        const metadata = extractMetadata(content, file)
        return metadata
      })
      .filter(post => post !== null)
      .sort((a, b) => new Date(b.dateObj) - new Date(a.dateObj)) // Sort by date, newest first
    
    // Write to public directory so it's served as static file
    const outputPath = join(process.cwd(), 'public/blog-posts.json')
    writeFileSync(outputPath, JSON.stringify(blogPosts, null, 2))
    
    console.log(`✅ Generated blog data for ${blogPosts.length} posts`)
    return blogPosts
  } catch (error) {
    console.error('❌ Could not generate blog data:', error)
    return []
  }
}

const extractMetadata = (content, filename) => {
  try {
    const slug = filename.replace('.vue', '')
    
    // Try to parse frontmatter first
    const { data: frontmatter, content: fileContent } = matter(content)
    
    // If frontmatter exists, use it
    if (frontmatter && Object.keys(frontmatter).length > 0) {
      const dateObj = frontmatter.date ? new Date(frontmatter.date) : new Date()
      
      return {
        slug,
        title: frontmatter.title || 'Untitled',
        description: frontmatter.description || '',
        category: frontmatter.category || 'ALGEMEEN',
        date: frontmatter.date || new Date().toISOString().split('T')[0],
        dateObj,
        readingTime: frontmatter.readingTime || '5 min leestijd',
        author: frontmatter.author || 'Trevi Awater',
        url: `/blog/${slug}`
      }
    }
    
    // Fallback to content parsing if no frontmatter
    const categoryMatch = content.match(/<div class="text-sm text-blue-600 font-semibold mb-2">([^<]+)<\/div>/)
    const category = categoryMatch ? categoryMatch[1] : 'ALGEMEEN'
    
    const titleMatch = content.match(/<h1[^>]*>([^<]+)<\/h1>/)
    const title = titleMatch ? titleMatch[1].trim() : 'Untitled'
    
    const descMatch = content.match(/<p class="text-xl text-gray-600[^"]*">([^<]+)<\/p>/)
    const description = descMatch ? descMatch[1].trim() : ''
    
    const dateMatch = content.match(/<span>(\d+ \w+ \d{4})<\/span>/)
    const dateString = dateMatch ? dateMatch[1] : '1 januari 2024'
    
    const readTimeMatch = content.match(/<span>(\d+ min leestijd)<\/span>/)
    const readingTime = readTimeMatch ? readTimeMatch[1] : '5 min leestijd'
    
    const date = parseDutchDate(dateString)
    
    return {
      slug,
      title,
      description,
      category,
      date: dateString,
      dateObj: date,
      readingTime,
      url: `/blog/${slug}`
    }
  } catch (error) {
    console.warn(`Could not extract metadata from ${filename}:`, error)
    return null
  }
}

const parseDutchDate = (dateString) => {
  const months = {
    'januari': '01', 'februari': '02', 'maart': '03', 'april': '04',
    'mei': '05', 'juni': '06', 'juli': '07', 'augustus': '08',
    'september': '09', 'oktober': '10', 'november': '11', 'december': '12'
  }
  
  const parts = dateString.split(' ')
  if (parts.length === 3) {
    const day = parts[0].padStart(2, '0')
    const month = months[parts[1].toLowerCase()]
    const year = parts[2]
    
    if (month) {
      return new Date(`${year}-${month}-${day}`)
    }
  }
  
  // Fallback to current date if parsing fails
  return new Date()
}

// Run the script
generateBlogData()
