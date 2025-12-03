import React from 'react'

const Footer: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-pearl-border bg-pearl-surface text-pearl-subtle">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="font-display text-pearl-text">
          <span className="text-pearl-primary">PearlOak</span> Realty
        </div>
        <div className="text-sm">© {new Date().getFullYear()} PearlOak. All rights reserved.</div>
        <div className="flex items-center gap-4 text-sm">
          <a className="hover:text-pearl-primary transition-colors" href="#">Privacy</a>
          <a className="hover:text-pearl-primary transition-colors" href="#">Terms</a>
          <a className="hover:text-pearl-primary transition-colors" href="#">Contact</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
