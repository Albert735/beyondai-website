import React from 'react'

import type { RolesListBlock as RolesListBlockType } from '@/payload-types'
import { Section } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'
import { Reveal } from '@/components/Reveal'

type Props = RolesListBlockType & { disableInnerContainer?: boolean }

export const RolesListBlock: React.FC<Props> = ({ eyebrow, heading, roles }) => {
  if (!roles || roles.length === 0) return null

  return (
    <Section>
      <SectionHeader eyebrow={eyebrow} heading={heading} />
      <ul className="mt-12 border-b border-border md:mt-16">
        {roles.map((role, i) => (
          <Reveal
            as="li"
            key={i}
            className="grid grid-cols-1 gap-4 border-t border-border py-8 md:grid-cols-12 md:gap-8 md:py-10"
          >
            <div className="md:col-span-5">
              <h3 className="text-title text-foreground">{role.title}</h3>
              {role.commitment && (
                <p className="dateline mt-3 text-muted-foreground">{role.commitment}</p>
              )}
            </div>
            <div className="md:col-span-7">
              <p className="max-w-[60ch] leading-relaxed text-muted-foreground">
                {role.description}
              </p>
              {Array.isArray(role.skills) && role.skills.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {role.skills.map((s, si) => (
                    <li
                      key={si}
                      className="border border-border px-2.5 py-1 text-xs font-medium text-foreground"
                    >
                      {s.skill}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
