'use client'

import { useState, useRef, useEffect, useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { scanPrescription } from '@/app/actions'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ScrollText, Loader2, RefreshCw, Upload, Camera } from 'lucide-react'
import Image from 'next/image'
import { useToast } from '@/hooks/use-toast'
import { ApiKeyErrorDialog } from '@/components/api-key-error-dialog'

const initialState = {
  transcription: undefined,
  summary: undefined,
  error: undefined,
}

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ScrollText className="mr-2 h-4 w-4" />}
      Scan Prescription
    </Button>
  )
}

function ScannerForm({ formAction, onImageSelect }: { formAction: (payload: FormData) => void; onImageSelect: (preview: string | null) => void }) {
  const formRef = useRef<HTMLFormElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const result = reader.result as string
        setImagePreview(result)
        onImageSelect(result)
      }
      reader.readAsDataURL(file)
    } else {
      setImagePreview(null)
      onImageSelect(null)
    }
  }

  return (
    <form ref={formRef} action={formAction} className="space-y-6">
      <div className="grid w-full items-center gap-1.5">
        <Label htmlFor="prescription-image">Prescription Image</Label>
        <Input id="prescription-image" name="image" type="file" accept="image/*" required onChange={handleImageChange} className="hidden" ref={fileInputRef}/>
         <div className="grid grid-cols-2 gap-2">
            <Button type="button" variant="outline" onClick={() => {
              fileInputRef.current?.removeAttribute('capture');
              fileInputRef.current?.click();
            }}>
                <Upload className="mr-2 h-4 w-4" /> Upload
            </Button>
            <Button type="button" variant="outline" onClick={() => {
              fileInputRef.current?.setAttribute('capture', 'environment');
              fileInputRef.current?.click();
            }}>
                <Camera className="mr-2 h-4 w-4" /> Capture
            </Button>
        </div>
      </div>
      {imagePreview && (
        <div className="mt-4 relative aspect-video w-full overflow-hidden rounded-lg border bg-muted">
          <Image src={imagePreview} alt="Prescription preview" fill style={{ objectFit: 'contain' }} />
        </div>
      )}
      <SubmitButton />
    </form>
  )
}

export function PrescriptionScanner() {
  const [state, formAction] = useActionState(scanPrescription, initialState)
  const [showApiKeyDialog, setShowApiKeyDialog] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [savedResults, setSavedResults] = useState<{ transcription?: string; summary?: string }>({})
  const [formKey, setFormKey] = useState(0)
  const { toast } = useToast()

  useEffect(() => {
    if (state.error) {
      if (state.isApiKeyError) {
        setShowApiKeyDialog(true)
      } else {
        toast({
          variant: "destructive",
          title: "Scan Failed",
          description: state.error,
        })
      }
    } else if (state.transcription || state.summary) {
      setSavedResults({ transcription: state.transcription, summary: state.summary })
      setShowResults(true)
    }
  }, [state, toast])

  const handleReset = () => {
    setShowResults(false)
    setSavedResults({})
    setFormKey(prev => prev + 1)
  }

  return (
    <>
      <ApiKeyErrorDialog open={showApiKeyDialog} onOpenChange={setShowApiKeyDialog} />
      <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Prescription Scanner</CardTitle>
        <CardDescription>Upload or take a photo of a handwritten prescription to get it transcribed and summarized.</CardDescription>
      </CardHeader>
      <CardContent>
        {!showResults ? (
          <ScannerForm key={formKey} formAction={formAction} onImageSelect={() => {}} />
        ) : (
          <div className="mt-6 space-y-6">
            <Card className="bg-background/50">
                <CardHeader>
                    <CardTitle className="font-headline text-lg flex items-center gap-2">
                      AI Summary
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="whitespace-pre-wrap leading-relaxed">{savedResults.summary}</p>
                </CardContent>
            </Card>
            <Card className="bg-background/50">
                <CardHeader>
                    <CardTitle className="font-headline text-lg">Full Transcription</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">{savedResults.transcription}</p>
                </CardContent>
            </Card>
            <Button variant="outline" onClick={handleReset} className="w-full">
              <RefreshCw className="mr-2 h-4 w-4" />
              Scan Another Prescription
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
    </>
  )
}
