/**
 * Roles, in one place. The About page counts these and the Experience page
 * renders them, so the number on the card can never drift from the list.
 */
export type Role = {
  organization: string; organizationUrl?: string; subtitle?: string;
  dateRange: string; location?: string; items: string[]; skills?: string;
};

export const ROLES: Role[] = [
  {
    organization: "Rosenblatt Securities",
    organizationUrl: "https://www.rblt.com",
    subtitle: "Equity Research Associate",
    dateRange: "Mar 2026 - Present",
    location: "New York, NY",
    skills: "Equity Research, Financial Modelling, Valuation, Financial Statement Analysis",
    items: [
      "Support the FinTech, digital assets and high-performance-computing infrastructure coverage, and report to the senior analyst on the franchise.",
    ],
  },
  {
    organization: "Boston University, Metropolitan College",
    organizationUrl: "https://www.bu.edu",
    subtitle: "Visiting Researcher",
    dateRange: "Feb 2026 - Mar 2026",
    location: "Boston, MA",
    skills: "Python, Market Microstructure, Event Studies, Research",
    items: [
      "Studied the market microstructure of decentralised-finance perpetual futures. Built a dataset across several exchanges covering 17 crypto, tokenised-equity and tokenised-commodity perpetuals, and a method that finds events in the data itself, because these markets have no opening bell. Published in the International Journal of Financial Studies (DOI:10.3390/ijfs14070178).",
      "Compared robust risk proxies for constrained portfolios across nine U.S. sector ETFs and 27 years of data. Accepted at Risks (MDPI).",
    ],
  },
  {
    organization: "Boston University, Metropolitan College",
    organizationUrl: "https://www.bu.edu",
    subtitle: "Research Assistant",
    dateRange: "Oct 2024 - Jan 2026",
    location: "Boston, MA",
    skills: "Python, scikit-learn, Pandas, NumPy, PyTorch, TensorFlow, R, SQL, Git, Back-testing, Research",
    items: [
      "Built and back-tested proprietary trading strategies that compare Mean Absolute Deviation (MAD) with Markowitz mean-variance optimization across 9 sector ETFs. This covered risk-constrained portfolio construction, rebalancing rules, and performance analysis with Sharpe ratios, maximum drawdown and transaction costs.",
      "Researched momentum trading strategies in crude oil ETFs and futures, and built long-short models with annualized returns of up to 19.9% over an 18-year test period. Published in Stocks & Commodities Magazine (September 2025).",
      "Built a strategy that uses overnight silver returns to predict Bitcoin price moves, with lower drawdowns in a 10-year backtest. Published in Stocks & Commodities Magazine (June 2025).",
      "Built a probabilistic framework that cuts the compute needed to fine-tune models. It uses several distributions to estimate Random Forest performance, with less than 3% relative error across configurations. Published as 'Estimating the Accuracy of a Bagged Ensemble' (DOI:10.5121/mlaij.2025.12106).",
    ],
  },
  {
    organization: "Raising A Mathematician Foundation",
    organizationUrl: "https://www.mathscircle.org",
    subtitle: "Program Operations Intern",
    dateRange: "Jul 2024 - Aug 2024",
    location: "Mumbai, India",
    skills: "Python, Microsoft Office (Excel, Word, PowerPoint), Jira, Confluence, Leadership",
    items: [
      "Led the Maths Circle Initiative at RAM Foundation in India with a team of five. We used applicant data to find the markets with the most potential for new educational programs.",
      "Set up Jira, Confluence and Slack so the teams could track tasks, keep documentation and talk to each other in one place.",
    ],
  },
  {
    organization: "Fino Payments Bank",
    organizationUrl: "https://www.finobank.com",
    subtitle: "Data Science Intern",
    dateRange: "May 2023 - Jul 2023",
    location: "Mumbai, India",
    skills: "Python (PySpark), R, SQL, Microsoft Office (Advanced Excel & VBA, Word, PowerPoint), Stakeholder Communication",
    items: [
      "Built a database of 6,000+ government-sponsored financial schemes using PySpark and pattern recognition on customer-level transaction data. Used it to present a revenue growth strategy that could double revenue.",
    ],
  },
  {
    organization: "Greater Mumbai Science Teachers' Association",
    organizationUrl: "https://www.mathscircle.org",
    subtitle: "Mathematics & Physics Teacher",
    dateRange: "May 2023 - Jul 2023",
    location: "Mumbai, India",
    skills: "Quantitative Reasoning, Data Interpretation, Scientific Communication, Leadership and Mentorship",
    items: [
      "Helped students prepare for each stage leading up to the International Junior Science Olympiad.",
    ],
  },
];
