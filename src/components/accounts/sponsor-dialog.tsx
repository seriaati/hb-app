import { useTranslation } from 'react-i18next'
import { ExternalLink, Heart } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { buttonVariants } from '@/components/ui/button'
import { DONATE_URL, SPONSOR_URL } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface SponsorDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SponsorDialog({ open, onOpenChange }: SponsorDialogProps) {
  const { t } = useTranslation()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle style={{ fontFamily: 'var(--font-display)' }}>
            {t('sponsor_limit_title')}
          </DialogTitle>
          <DialogDescription>{t('sponsor_limit_desc')}</DialogDescription>
        </DialogHeader>

        <p className="text-xs text-muted-foreground leading-relaxed">{t('sponsor_donate_note')}</p>

        <DialogFooter>
          <a
            href={SPONSOR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: 'outline' }), 'gap-2 font-semibold sm:flex-1')}
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <ExternalLink />
            {t('sponsor_perks_link')}
          </a>
          <a
            href={DONATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: 'default' }), 'gap-2 font-semibold sm:flex-1')}
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <Heart />
            {t('sponsor_donate')}
          </a>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
