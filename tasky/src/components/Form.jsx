import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';

const AddTaskForm = (props) => {

  return (
    <Box
      component="form"
      sx={{
        '& .MuiOutlinedInput-root': {
          m: 1,
          width: '30ch'
        },
      }}
      onSubmit={props.submit}
    >

      <div>
        <TextField
          required
          id="outlined-required"
          name="title"
          label="Task Title"
          value={props.values.title}
          slotProps={{
            inputLabel: { shrink: true }
          }}
          onChange={(event) => props.change(event)}
        />
      </div>

      <div>
        <TextField
          required
          name="deadline"
          label="Deadline"
          value={props.values.deadline}
          slotProps={{
            inputLabel: { shrink: true }
          }}
          type="date"
          onChange={(event) => props.change(event)}
        />
      </div>

      <div>
        <TextField
          name="description"
          id="outlined-multiline-static"
          label="Task Details"
          value={props.values.description}
          slotProps={{
            inputLabel: { shrink: true }
          }}
          multiline
          rows={4}
          onChange={(event) => props.change(event)}
        />
      </div>

      <div>
        <TextField
          select
          name="priority"
          label="Priority"
          value={props.values.priority}
          onChange={(event) => props.change(event)}
        >
          <MenuItem value="Low">Low</MenuItem>
          <MenuItem value="Medium">Medium</MenuItem>
          <MenuItem value="High">High</MenuItem>
        </TextField>
      </div>

      <div>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          sx={{
            m: 1,
            p: 1,
            width: '95%'
          }}
        >
          Add Task
        </Button>
      </div>

    </Box>
  )
};

export default AddTaskForm;