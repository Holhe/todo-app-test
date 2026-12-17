import { test, expect } from '@playwright/test';
import { TodoPage } from '../pages/TodoPage';

test.describe("ToDo app tests", () => {
  let todoPage: TodoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.open();
  })

  test('TL-19-1 Create one Todo item', async () => {
    await expect(todoPage.todoItems).not.toBeVisible();
    await todoPage.addTodo('test todo item');
    await expect(todoPage.todoItems).toBeVisible();
  });

  test('TL-19-2 Create two Todo items', async () => {
    await expect(todoPage.itemCountSpan).not.toBeVisible();
    await todoPage.addTodo('test todo item');
    await todoPage.addTodo('test todo item 2');
    await todoPage.checkItemsLeft(2);
  });

  test('TL-19-3 Create two Todo items -> activate 1 -> click "clear completed"', async () => {
    await expect(todoPage.todoItems).not.toBeVisible();
    await todoPage.addTodo('test todo item 1');
    await todoPage.addTodo('test todo item 2');
    await expect(todoPage.todoItems).toHaveCount(2);
    await todoPage.checkItemsLeft(2);
    await todoPage.activateTodo(0);
    await todoPage.checkItemsLeft(1);
    await expect(todoPage.todoItems).toHaveCount(2);
    await todoPage.clearCompletedButton.click();
    await todoPage.checkItemsLeft(1);
    await expect(todoPage.todoItems).toHaveCount(1);
  });

  test('TL-19-4 Create two Todo items -> set active filter -> activate 1 -> check 1 on completed filter', async () => {
    await expect(todoPage.todoItems).not.toBeVisible();
    await todoPage.addTodo('activated');
    await todoPage.addTodo('not activated');
    await expect(todoPage.todoItems).toHaveCount(2);
    await todoPage.activeFilter.click();
    await todoPage.activateTodo(0);
    await todoPage.checkItemsLeft(1);
    await expect(todoPage.todoItems).toHaveCount(1);
    await expect(todoPage.todoItems).toHaveText('not activated');
    await todoPage.completedFilter.click();
    await expect(todoPage.todoItems).toHaveCount(1);
    await expect(todoPage.todoItems).toHaveText('activated');
  });

  test('TL-19-5 Create one Todo item -> activate it', async () => {
    await todoPage.addTodo('test todo item');
    await todoPage.checkItemsLeft(1);
    await todoPage.activateTodo(0);
    await expect(todoPage.todoItems).toHaveClass(/completed/);
    await todoPage.checkItemsLeft(0);
  });

  test('TL-19-6 Create one Todo item -> delete it', async () => {
    await todoPage.addTodo('test todo item');
    await expect(todoPage.todoItems).toBeVisible();
    await todoPage.deleteTodo(0);
    await expect(todoPage.todoItems).not.toBeVisible();
  });

  test('TL-19-7 Create two Todo items -> activate 1 -> check "Active" filter', async () => {
    await todoPage.addTodo('activated');
    await todoPage.addTodo('not activated');
    await todoPage.activateTodo(0);
    await todoPage.activeFilter.click();
    await expect(todoPage.todoItems).toHaveCount(1);
    await expect(todoPage.todoItems).toHaveText('not activated');
  });

  test('TL-19-8 Create two Todo items -> activate 1 -> check "All" filter', async () => {
    await todoPage.addTodo('activated');
    await todoPage.addTodo('not activated');
    await todoPage.activateTodo(0);
    await todoPage.completedFilter.click();
    await expect(todoPage.todoItems).toHaveCount(1);
    await todoPage.allFilter.click();
    await expect(todoPage.todoItems).toHaveCount(2);
    await expect(todoPage.todoItems).toHaveText(['activated', 'not activated']);
  });
});
