import { MarketSolutionPage } from './app.po';

describe('market-solution App', () => {
  let page: MarketSolutionPage;

  beforeEach(() => {
    page = new MarketSolutionPage();
  });

  it('should display welcome message', () => {
    page.navigateTo();
    expect(page.getParagraphText()).toEqual('Welcome to app!!');
  });
});
