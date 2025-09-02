"use client"

import { useMemo, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import Image from "next/image"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { Upload, ArrowRight, ArrowLeft } from "lucide-react"

const FormSchema = z.object({
  // identification
  autoId: z.string(),
  externalId: z.string().optional(),
  species: z.enum(["cow", "buffalo", "other"]).default("cow"),
  breed: z.string().min(1, "Select a breed"),
  sex: z.enum(["female", "male"]).default("female"),
  dateOfBirth: z.string().optional(),
  ageMonths: z.coerce.number().min(0).optional(),
  status: z.enum(["active", "sold", "deceased"]).default("active"),

  // lineage
  sireId: z.string().optional(),
  damId: z.string().optional(),
  lineageNotes: z.string().optional(),

  // health
  healthNotes: z.string().optional(),

  // images
  images: z.any().optional(),
})

type FormValues = z.infer<typeof FormSchema>

export function RegistrationForm() {
  const { toast } = useToast()
  const autoId = useMemo(() => {
    const d = new Date()
    const seq = String(d.getTime()).slice(-4)
    return `HM-${d.getFullYear()}-${seq}`
  }, [])

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      autoId,
      externalId: "",
      species: "cow",
      breed: "",
      sex: "female",
      dateOfBirth: "",
      ageMonths: undefined,
      status: "active",
      sireId: "",
      damId: "",
      lineageNotes: "",
      healthNotes: "",
      images: undefined,
    },
  })

  const [activeTab, setActiveTab] = useState<"identification" | "lineage" | "health" | "media">("identification")
  const [previews, setPreviews] = useState<string[]>([])

  function handleImages(files: FileList | null) {
    if (!files) return
    const urls = Array.from(files).map((f) => URL.createObjectURL(f))
    setPreviews((p) => [...p, ...urls])
  }

  async function onSubmit(values: FormValues) {
    // In a real app, send to API. For now, just confirm.
    console.log("[v0] Registration submit:", values)
    toast({
      title: "Registration saved",
      description: "The animal record has been saved locally.",
    })
  }

  const statusBadge = (status: FormValues["status"]) => {
    if (status === "active") return <Badge className="bg-primary text-primary-foreground">Active</Badge>
    if (status === "sold") return <Badge className="bg-accent text-accent-foreground">Sold</Badge>
    // Using destructive within our 5-color system mapping (neutral/dark)
    return (
      <Badge variant="outline" className="border-border text-foreground">
        Deceased
      </Badge>
    )
  }

  return (
    <Card>
      <CardHeader className="flex flex-col gap-2">
        <CardTitle className="text-pretty">New Animal</CardTitle>
        <div className="flex items-center gap-3 text-sm">
          <span className="text-muted-foreground">Auto ID:</span>
          <code className="rounded bg-muted px-2 py-0.5">{form.getValues("autoId")}</code>
          <span className="text-muted-foreground">Status:</span>
          {statusBadge(form.watch("status"))}
        </div>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
              <TabsList className="grid grid-cols-4 w-full">
                <TabsTrigger value="identification">Identification</TabsTrigger>
                <TabsTrigger value="lineage">Lineage</TabsTrigger>
                <TabsTrigger value="health">Health History</TabsTrigger>
                <TabsTrigger value="media">Images / Documents</TabsTrigger>
              </TabsList>

              <TabsContent value="identification" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="autoId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Auto-generated ID</FormLabel>
                        <FormControl>
                          <Input {...field} readOnly className="bg-muted" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="externalId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>External/Tag ID</FormLabel>
                        <FormControl>
                          <Input placeholder="Optional tag ID" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="species"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Species</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select species" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="cow">Cow</SelectItem>
                            <SelectItem value="buffalo">Buffalo</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="breed"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Breed</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Holstein Friesian" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="sex"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Sex</FormLabel>
                        <FormControl>
                          <RadioGroup
                            className="flex items-center gap-6"
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="female" id="sex-female" />
                              <Label htmlFor="sex-female">Female</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="male" id="sex-male" />
                              <Label htmlFor="sex-male">Male</Label>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="dateOfBirth"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Date of Birth</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="ageMonths"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Age (months)</FormLabel>
                        <FormControl>
                          <Input type="number" min={0} placeholder="Auto-calc optional" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="status"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel>Status</FormLabel>
                        <FormControl>
                          <RadioGroup
                            className="flex items-center gap-6"
                            onValueChange={(v) => {
                              field.onChange(v)
                            }}
                            defaultValue={field.value}
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="active" id="status-active" />
                              <Label htmlFor="status-active">Active</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="sold" id="status-sold" />
                              <Label htmlFor="status-sold">Sold</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="deceased" id="status-deceased" />
                              <Label htmlFor="status-deceased">Deceased</Label>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </TabsContent>

              <TabsContent value="lineage" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="sireId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Sire (Father) ID</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., HM-2023-0123" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="damId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Dam (Mother) ID</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., HM-2021-0456" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="lineageNotes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Lineage Notes</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Add lineage details, traits, or remarks..."
                          className="min-h-24"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </TabsContent>

              <TabsContent value="health" className="space-y-4">
                <FormField
                  control={form.control}
                  name="healthNotes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Health Notes</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Vaccinations, treatments, observations..."
                          className="min-h-28"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="text-sm text-muted-foreground">
                  Tip: Detailed records can be added from the Health module after registration.
                </div>
              </TabsContent>

              <TabsContent value="media" className="space-y-4">
                <div className="flex flex-col gap-3">
                  <Label htmlFor="images">Upload Images / Documents</Label>
                  <div className="flex items-center gap-3">
                    <Button type="button" variant="outline" className="gap-2 bg-transparent" asChild>
                      <label htmlFor="images" className="cursor-pointer">
                        <Upload className="h-4 w-4" />
                        Choose files
                      </label>
                    </Button>
                    <Input
                      id="images"
                      type="file"
                      accept="image/*,.pdf"
                      multiple
                      className="hidden"
                      onChange={(e) => handleImages(e.target.files)}
                    />
                  </div>

                  {previews.length > 0 ? (
                    <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                      {previews.map((src, idx) => (
                        <li key={idx} className="rounded-md border border-border overflow-hidden">
                          <Image
                            src={src || "/placeholder.svg"}
                            alt={`Upload preview ${idx + 1}`}
                            width={320}
                            height={200}
                            className="h-28 w-full object-cover"
                            crossOrigin="anonymous"
                          />
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="rounded-md border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                      No files selected yet.
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex items-center justify-between pt-2">
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() =>
                    setActiveTab((t) =>
                      t === "identification"
                        ? "identification"
                        : (["identification", "lineage", "health", "media"] as const)[
                            (["identification", "lineage", "health", "media"] as const).indexOf(t) - 1
                          ],
                    )
                  }
                  className="gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Previous
                </Button>
                <Button
                  type="button"
                  onClick={() =>
                    setActiveTab((t) =>
                      t === "media"
                        ? "media"
                        : (["identification", "lineage", "health", "media"] as const)[
                            (["identification", "lineage", "health", "media"] as const).indexOf(t) + 1
                          ],
                    )
                  }
                  className="gap-2"
                >
                  Next
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex gap-2">
                <Button type="submit" variant="outline">
                  Save Draft
                </Button>
                <Button type="submit" className="bg-primary text-primary-foreground">
                  Save & Close
                </Button>
              </div>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
