import { selectIsLoggedIn } from "@/app/app-slice"
import { CreateItemForm } from "@/common/components/CreateItemForm/CreateItemForm"
import { useAppSelector } from "@/common/hooks"
import { Path } from "@/common/routing"
import { useAddTodolistMutation } from "@/features/todolists/api/todolistsApi"
import { Todolists } from "@/features/todolists/ui/Todolists/Todolists"
import Container from "@mui/material/Container"
import Grid from "@mui/material/Grid"
import { Navigate } from "react-router"

export const Main = () => {
  const isLoggedIn = useAppSelector(selectIsLoggedIn)

  const [addTodolist] = useAddTodolistMutation()

  if (!isLoggedIn) {
    return <Navigate to={Path.Login} />
  }

  return (
    <Container maxWidth={"lg"}>
      <Grid container sx={{ mb: "30px" }}>
        <CreateItemForm onCreateItem={addTodolist} />
      </Grid>
      <Grid container spacing={4}>
        <Todolists />
      </Grid>
    </Container>
  )
}
