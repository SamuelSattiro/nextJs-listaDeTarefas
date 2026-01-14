import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import {
  Plus,
  List,
  Check,
  ArrowDownRight,
  SquarePen,
  Trash,
  ListCheck,
  Sigma
} from 'lucide-react'

const Home = () => {
  return (
    <main className="w-full h-screen bg-gray-100 flex justify-center items-center">
      <Card className="w-lg">
        <CardHeader className="flex">
          <Input placeholder="Adicionar tarefa" />
          <Button className="cursor-pointer text-center">
            <Plus />
            Cadastrar
          </Button>
        </CardHeader>
        <CardContent>
          <Separator />
          <div className="flex gap-2 mt-5">
            <Badge
              variant="default"
              className="cursor-pointer flex items-center justify-center"
            >
              <List />
              Todas
            </Badge>
            <Badge
              variant="outline"
              className="cursor-pointer flex items-center justify-center"
            >
              <ArrowDownRight />
              Não finalizadas
            </Badge>
            <Badge
              variant="outline"
              className="cursor-pointer flex items-center justify-center"
            >
              <Check />
              Concluídas
            </Badge>
          </div>
          <div className="mt-5  border-b-2">
            <div className=" h-14 flex justify-between items-center border-t-2">
              <div className="bg-green-300 w-1 h-full"></div>
              <p className="flex-1 mx-2 text-sm">Estudar React</p>
              <div className="flex mr-2 gap-3">
                <Dialog>
                  <DialogTrigger asChild>
                    <SquarePen size={14} className="cursor-pointer" />
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Editar Tarefa</DialogTitle>
                    </DialogHeader>
                    <div className="flex items-center gap-1">
                      <Input placeholder='Editar Tarefa'/>
                      <Button className='cursor-pointer'>Editar</Button>
                    </div>
                  </DialogContent>
                </Dialog>
                <Trash size={14} className="cursor-pointer" />
              </div>
            </div>
          </div>
          <div className="flex justify-between mt-5">
            <div className="flex gap-1 items-center">
              <ListCheck size={18} />
              <p className="text-xs">Tarefas Concluídas (3/3) </p>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="outline"
                  className="text-xs h-7 cursor-pointer"
                >
                  <Trash size={18} />
                  Limpar tarefas concluídas
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="">
                <AlertDialogHeader>
                  <AlertDialogTitle>
                    Tem certeza que deseja excluir 2 itens?
                  </AlertDialogTitle>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogAction>Sim</AlertDialogAction>
                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
          <div className="h-2 w-full bg-gray-100 mt-4 rounded-md">
            <div
              className="h-full bg-blue-600 rounded-md"
              style={{ width: '50%' }}
            ></div>
          </div>
          <div className="flex justify-end items-center mt-4 gap-1">
            <Sigma size={18} />
            <p className="text-xs">3 tarefas no total</p>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}

export default Home
