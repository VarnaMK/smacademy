import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CoursesPage extends BasePage {

  readonly courseList: Locator;

  readonly searchBar: Locator;


  constructor(page: Page) {
    super(page);

    this.courseList = page.getByTestId('course-list');

    this.searchBar = page.getByTestId('search-bar');

  }

  async open(): Promise<void> {
    await this.goto('/courses');
    await this.waitForLoad();
  }
}
