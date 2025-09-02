import { Button } from "@/components/ui/button"
import AddAnimalDialog from "@/components/animals/add-animal-dialog"
import AnimalsTable from "@/components/animals/animals-table"

const animals = [
  { id: "A-203", breed: "Holstein", age: "3y 2m", status: "Lactating" },
  { id: "B-117", breed: "Jersey", age: "2y 7m", status: "Heat" },
  { id: "C-044", breed: "Guernsey", age: "4y 0m", status: "Under Treatment" },
]

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl md:text-2xl font-semibold">Animals</h1>
        <AddAnimalDialog>
          <Button size="sm" className="bg-[var(--color-primary)] hover:bg-[var(--color-accent)]">
            Add Animal
          </Button>
        </AddAnimalDialog>
      </div>
      <AnimalsTable animals={animals} />
    </div>
  )
}
