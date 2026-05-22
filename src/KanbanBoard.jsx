import React, { useState, useEffect, useCallback, useMemo, memo } from 'react';
import { MdAdd, MdDelete, MdEdit, MdClose } from 'react-icons/md';

// Initial Data Structure
const INITIAL_DATA = {
  tasks: {
    'task-1': { id: 'task-1', content: 'Research Kanban patterns' },
    'task-2': { id: 'task-2', content: 'Implement drag and drop' },
    'task-3': { id: 'task-3', content: 'Add persistence layer' },
    'task-4': { id: 'task-4', content: 'Optimize with memoization' },
  },
  columns: {
    'col-1': { id: 'col-1', title: 'To Do', taskIds: ['task-1', 'task-2'] },
    'col-2': { id: 'col-2', title: 'In Progress', taskIds: ['task-3'] },
    'col-3': { id: 'col-3', title: 'Done', taskIds: ['task-4'] },
  },
  columnOrder: ['col-1', 'col-2', 'col-3'],
};

// --- Sub-components ---

const TaskCard = memo(({ task, index, columnId, onDragStart, onEditTask, onDeleteTask }) => {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, task.id, columnId, index)}
      className="bg-white p-3 mb-2 rounded shadow-sm border border-gray-200 cursor-grab active:cursor-grabbing hover:border-blue-400 group relative"
    >
      <div className="flex justify-between items-start">
        <p className="text-sm text-gray-700 break-words flex-1">{task.content}</p>
        <div className="hidden group-hover:flex space-x-1 ml-2">
          <button onClick={() => onEditTask(task.id)} className="text-gray-400 hover:text-blue-500">
            <MdEdit size={14} />
          </button>
          <button onClick={() => onDeleteTask(task.id, columnId)} className="text-gray-400 hover:text-red-500">
            <MdDelete size={14} />
          </button>
        </div>
      </div>
    </div>
  );
});

const Column = memo(({ column, tasks, onDragStart, onDragOver, onDrop, onAddTask, onEditColumn, onDeleteColumn, onEditTask, onDeleteTask }) => {
  return (
    <div
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, column.id)}
      className="bg-gray-100 w-72 min-w-72 rounded-lg flex flex-col max-h-[80vh] mr-4 shadow-sm"
    >
      <div className="p-3 flex justify-between items-center group">
        <h3 className="font-bold text-gray-700">{column.title}</h3>
        <div className="flex space-x-2">
          <button onClick={() => onAddTask(column.id)} className="p-1 hover:bg-gray-200 rounded">
            <MdAdd className="text-gray-600" />
          </button>
          <div className="hidden group-hover:flex space-x-1">
            <button onClick={() => onEditColumn(column.id)} className="p-1 hover:bg-gray-200 rounded">
              <MdEdit size={14} className="text-gray-500" />
            </button>
            <button onClick={() => onDeleteColumn(column.id)} className="p-1 hover:bg-gray-200 rounded">
              <MdDelete size={14} className="text-gray-500" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 min-h-[50px]">
        {tasks.map((task, index) => (
          <TaskCard
            key={task.id}
            task={task}
            index={index}
            columnId={column.id}
            onDragStart={onDragStart}
            onEditTask={onEditTask}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </div>
    </div>
  );
});

// --- Main Component ---

const KanbanBoard = () => {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('kanbanData');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  const [isSyncing, setIsSyncing] = useState(false);

  // Persistence
  useEffect(() => {
    localStorage.setItem('kanbanData', JSON.stringify(data));
  }, [data]);

  // Real-time sync simulation (Bonus)
  const simulateSync = useCallback(() => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 800);
  }, []);

  // --- Drag and Drop Handlers ---

  const handleDragStart = (e, taskId, sourceColumnId, index) => {
    e.dataTransfer.setData('taskId', taskId);
    e.dataTransfer.setData('sourceColumnId', sourceColumnId);
    e.dataTransfer.setData('sourceIndex', index);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, destColumnId) => {
    const taskId = e.dataTransfer.getData('taskId');
    const sourceColumnId = e.dataTransfer.getData('sourceColumnId');
    const sourceIndex = parseInt(e.dataTransfer.getData('sourceIndex'), 10);

    if (sourceColumnId === destColumnId) return;

    // Optimistic Update
    const newData = { ...data };
    const sourceTaskIds = Array.from(newData.columns[sourceColumnId].taskIds);
    sourceTaskIds.splice(sourceIndex, 1);

    const destTaskIds = Array.from(newData.columns[destColumnId].taskIds);
    destTaskIds.push(taskId);

    setData({
      ...newData,
      columns: {
        ...newData.columns,
        [sourceColumnId]: { ...newData.columns[sourceColumnId], taskIds: sourceTaskIds },
        [destColumnId]: { ...newData.columns[destColumnId], taskIds: destTaskIds },
      },
    });
    simulateSync();
  };

  // --- CRUD Operations ---

  const addColumn = () => {
    const title = prompt("Enter column title:");
    if (!title) return;
    const newId = `col-${Date.now()}`;
    setData(prev => ({
      ...prev,
      columns: {
        ...prev.columns,
        [newId]: { id: newId, title, taskIds: [] }
      },
      columnOrder: [...prev.columnOrder, newId]
    }));
  };

  const deleteColumn = (columnId) => {
    if (!window.confirm("Delete this column and all its tasks?")) return;
    const newData = { ...data };
    const taskIdsToRemove = newData.columns[columnId].taskIds;
    
    delete newData.columns[columnId];
    newData.columnOrder = newData.columnOrder.filter(id => id !== columnId);
    taskIdsToRemove.forEach(id => delete newData.tasks[id]);
    
    setData(newData);
  };

  const editColumn = (columnId) => {
    const newTitle = prompt("New column title:", data.columns[columnId].title);
    if (!newTitle) return;
    setData(prev => ({
      ...prev,
      columns: {
        ...prev.columns,
        [columnId]: { ...prev.columns[columnId], title: newTitle }
      }
    }));
  };

  const addTask = (columnId) => {
    const content = prompt("Enter task content:");
    if (!content) return;
    const newId = `task-${Date.now()}`;
    setData(prev => ({
      ...prev,
      tasks: {
        ...prev.tasks,
        [newId]: { id: newId, content }
      },
      columns: {
        ...prev.columns,
        [columnId]: { ...prev.columns[columnId], taskIds: [...prev.columns[columnId].taskIds, newId] }
      }
    }));
  };

  const editTask = (taskId) => {
    const newContent = prompt("Edit task:", data.tasks[taskId].content);
    if (!newContent) return;
    setData(prev => ({
      ...prev,
      tasks: {
        ...prev.tasks,
        [taskId]: { ...prev.tasks[taskId], content: newContent }
      }
    }));
  };

  const deleteTask = (taskId, columnId) => {
    const newData = { ...data };
    delete newData.tasks[taskId];
    newData.columns[columnId].taskIds = newData.columns[columnId].taskIds.filter(id => id !== taskId);
    setData(newData);
  };

  return (
    <div className="p-6 bg-blue-500 min-h-screen font-sans">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">Kanban Board</h1>
        <div className="flex items-center space-x-4">
          {isSyncing && <span className="text-white text-sm animate-pulse">Syncing...</span>}
          <button
            onClick={addColumn}
            className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-md flex items-center space-x-2 transition"
          >
            <MdAdd /> <span>Add Column</span>
          </button>
        </div>
      </div>

      <div className="flex overflow-x-auto pb-4 items-start">
        {data.columnOrder.map(columnId => {
          const column = data.columns[columnId];
          const tasks = column.taskIds.map(taskId => data.tasks[taskId]);

          return (
            <Column
              key={columnId}
              column={column}
              tasks={tasks}
              onDragStart={handleDragStart}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onAddTask={addTask}
              onEditColumn={editColumn}
              onDeleteColumn={deleteColumn}
              onEditTask={editTask}
              onDeleteTask={deleteTask}
            />
          );
        })}
      </div>
    </div>
  );
};

export default KanbanBoard;
