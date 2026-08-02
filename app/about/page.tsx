import { Authors, allAuthors } from 'contentlayer/generated'
import { MDXLayoutRenderer } from 'pliny/mdx-components'
import AuthorLayout from '@/layouts/AuthorLayout'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'About',
  path: '/about/',
  description:
    'Information Technology student from Vietnam focused on offensive security, OSINT, and cloud security. Building open-source security tools and sharing practical write-ups on red team and detection engineering.',
  alternates: { canonical: './' },
})

export default function Page() {
  const author = allAuthors.find((p) => p.slug === 'default') as Authors

  return (
    <>
      <AuthorLayout content={author}>
        <MDXLayoutRenderer code={author.body.code} />
      </AuthorLayout>
    </>
  )
}
