import { expect, type Locator, type Page } from '@playwright/test';

export class TodoPage {
  readonly page: Page;
  readonly todoInput: Locator;
  readonly todoItems: Locator;
  readonly itemCountSpan: Locator;
  readonly clearCompletedButton: Locator;
  readonly allFilter: Locator;
  readonly activeFilter: Locator;
  readonly completedFilter: Locator;

  constructor(page: Page) {
    this.page = page;
    this.todoInput = page.getByTestId('text-input');
    this.todoItems = page.getByTestId('main').getByTestId('todo-item');
    this.itemCountSpan = page.locator('.todo-count');
    this.clearCompletedButton = page.locator('.clear-completed');
    this.allFilter = page.getByRole('link', { name: 'All' });
    this.activeFilter = page.getByRole('link', { name: 'Active' });
    this.completedFilter = page.getByRole('link', { name: 'Completed' });
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async addTodo(text: string): Promise<void> {
    await this.todoInput.fill(text);
    await this.todoInput.press('Enter');
  }

  async activateTodo(index: number): Promise<void> {
    await this.todoItems.nth(index).getByTestId('todo-item-toggle').click();
  }

  async deleteTodo(index: number): Promise<void> {
    const todoItem = this.todoItems.nth(index);
    await todoItem.hover();
    await todoItem.getByTestId('todo-item-button').click();
  }

  async checkItemsLeft(count: number): Promise<void> {
    expect(await this.itemCountSpan.innerText()).toContain(String(count));
  }
}
