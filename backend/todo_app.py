# todo_app.py

import pandas as pd
from datetime import datetime

# ---------------------------
# Step 1: Initialize or Load Tasks
# ---------------------------
try:
    tasks = pd.read_csv("tasks.csv")
except FileNotFoundError:
    tasks = pd.DataFrame(columns=["ID", "List", "Task", "Due Date", "Completed"])

# ---------------------------
# Step 2: Define Functions
# ---------------------------

# Save tasks to CSV
def save_tasks():
    tasks.to_csv("tasks.csv", index=False)

# Add a new task
def add_task():
    list_name = input("Enter list name: ")
    task_name = input("Enter task description: ")
    due_date = input("Enter due date (YYYY-MM-DD HH:MM) or leave blank: ")
    task_id = tasks["ID"].max() + 1 if not tasks.empty else 1
    tasks.loc[len(tasks)] = [task_id, list_name, task_name, due_date, False]
    save_tasks()
    print("Task added successfully!")

# Show all tasks
def show_tasks():
    if tasks.empty:
        print("No tasks found.")
    else:
        print(tasks)

# Mark a task as completed
def mark_completed():
    show_tasks()
    task_id = int(input("Enter task ID to mark as completed: "))
    if task_id in tasks["ID"].values:
        tasks.loc[tasks["ID"] == task_id, "Completed"] = True
        save_tasks()
        print("Task marked as completed!")
    else:
        print("Invalid task ID.")

# Edit a task
def edit_task():
    show_tasks()
    task_id = int(input("Enter task ID to edit: "))
    if task_id in tasks["ID"].values:
        idx = tasks[tasks["ID"] == task_id].index[0]
        tasks.at[idx, "Task"] = input("Enter new task description: ")
        tasks.at[idx, "List"] = input("Enter new list name: ")
        tasks.at[idx, "Due Date"] = input("Enter new due date (YYYY-MM-DD HH:MM): ")
        save_tasks()
        print("Task updated successfully!")
    else:
        print("Invalid task ID.")

# ---------------------------
# Step 3: Menu Loop
# ---------------------------
def main():
    while True:
        print("\n--- To-Do App ---")
        print("1. Add Task")
        print("2. Show Tasks")
        print("3. Mark Task Completed")
        print("4. Edit Task")
        print("5. Exit")

        choice = input("Enter choice: ")
        if choice == "1":
            add_task()
        elif choice == "2":
            show_tasks()
        elif choice == "3":
            mark_completed()
        elif choice == "4":
            edit_task()
        elif choice == "5":
            print("Exiting... Bye!")
            break
        else:
            print("Invalid choice! Try again.")

# Run the app
if __name__ == "__main__":
    main()
