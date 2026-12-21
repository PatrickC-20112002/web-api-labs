import { useState, useEffect, useContext } from 'react';
import AuthContext from '../contexts/authContext';
import '../App.css';
import Task from '../components/Task';
import AddTaskForm from '../components/Form';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';

function TasksPage() {
  const { user, signout } = useContext(AuthContext);
  const token = user.token;

  const [taskState, setTaskState] = useState({
  tasks: []
  });

  useEffect(() => {
  fetch('/api/tasks', {
    headers: {
        Authorization: `Bearer ${token}`
    }
})
    .then((response) => {
      if (response.status === 401) {
          signout();
          return [];
      }

      if (!response.ok) {
          throw new Error('Failed to retrieve tasks');
      }

      return response.json();
    })
    .then((tasks) => setTaskState({ tasks }))
    .catch((error) => console.error(error));
  }, [token, signout]);

  const [ formState, setFormState ] = useState({
  title: "",
  description: "",
  deadline: "",
  priority: "Low"
  });

  const doneHandler = async (task) => {
    try {
      const response = await fetch(`/api/tasks/${task._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          title: task.title,
          description: task.description,
          deadline: task.deadline,
          priority: task.priority,
          done: !task.done
        })
      });

      if (response.status === 401) {
        signout();
        return;
      }

      if (!response.ok) {
        throw new Error('Failed to update task');
      }

      const updatedTask = await response.json();

      setTaskState((previousState) => ({
        tasks: previousState.tasks.map((item) =>
          item._id === updatedTask._id ? updatedTask : item
        )
      }));
    } catch (error) {
      console.error(error);
    }
  };

  const deleteHandler = async (taskId) => {
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'DELETE',
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

      if (response.status === 401) {
        signout();
        return;
      }

      if (!response.ok) {
        throw new Error('Failed to delete task');
      }

      setTaskState((previousState) => ({
        tasks: previousState.tasks.filter(
          (task) => task._id !== taskId
        )
      }));
    } catch (error) {
      console.error(error);
    }
  };

  const formChangeHandler = (event) => {
    let form = {...formState};

    switch(event.target.name) {
      case "title":
        form.title = event.target.value;
        break;

      case "description":
        form.description = event.target.value;
        break;

      case "deadline":
        form.deadline = event.target.value;
        break;

      case "priority":
        form.priority = event.target.value;
        break;

      default:
        form = formState;
    }

    setFormState(form);
  }

  const formSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formState)
      });

      if (response.status === 401) {
        signout();
        return;
      }

      if (!response.ok) {
        throw new Error('Failed to create task');
      }

      const task = await response.json();

      setTaskState((previousState) => ({
        tasks: [...previousState.tasks, task]
      }));

      setFormState({
        title: "",
        description: "",
        deadline: "",
        priority: "Low"
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container">

      {/* Task Card Grid */}
      <Container maxWidth="md" component="main">
        <Grid
          container
          spacing={5}
          sx={{
            justifyContent: "center"
          }}
        >
          {taskState.tasks.map((task) => (
            <Task
              title={task.title}
              description={task.description}
              deadline={
                task.deadline
                  ? new Date(task.deadline).toLocaleDateString('en-IE')
                  : 'Not set'
              }
              priority={task.priority}
              done={task.done}
              key={task._id}
              markDone={() => doneHandler(task)}
              deleteTask={() => deleteHandler(task._id)}
            />
          ))}
        </Grid>
      </Container>
      {/* End Task Card Grid */}

      {/* Footer - Add Task Form */}
      <Container
        component="footer"
        sx={{
          borderTop: (theme) => `1px solid ${theme.palette.divider}`,
          my: 6,
          py: 6,
        }}
      >
        <Grid
          container
          sx={{
            justifyContent: "center"
          }}
        >
          <AddTaskForm
            submit={formSubmitHandler}
            change={formChangeHandler}
            values={formState}
          />
        </Grid>
      </Container>
      {/* End Footer */}

    </div>
  );
}

export default TasksPage;