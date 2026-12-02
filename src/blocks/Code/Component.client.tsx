'use client'
import { Highlight, themes } from 'prism-react-renderer'
import React from 'react'
import { CopyButton } from './CopyButton'

type Props = {
  code: string
  language?: string
}

export const Code: React.FC<Props> = ({ code, language = '' }) => {
  if (!code) return null

  return (
    <div className="tone-ink border border-border bg-background">
      <div className="flex items-center justify-between gap-4 border-b border-border pl-4">
        <span className="dateline text-muted-foreground">{language || 'code'}</span>
        <CopyButton code={code} />
      </div>
      <Highlight code={code} language={language} theme={themes.vsDark}>
        {({ getLineProps, getTokenProps, tokens }) => (
          <pre
            tabIndex={0}
            className="overflow-x-auto bg-transparent p-4 font-[ui-monospace,SFMono-Regular,Menlo,monospace] text-sm leading-relaxed"
            style={{ backgroundColor: 'transparent' }}
          >
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ className: 'table-row', line })}>
                <span className="table-cell select-none pr-4 text-right text-foreground/30">
                  {i + 1}
                </span>
                <span className="table-cell">
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </span>
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  )
}
