import { faqRepo } from "../repo/faqRepo";

export const faqService = {
  searchFAQs: (keyword) => {
    const allFAQs = faqRepo.getAllFAQs();

    if (!keyword.trim()) return allFAQs;

    const lowerKeyword = keyword.toLowerCase();
    return allFAQs.filter(
      (faq) =>
        faq.question.toLowerCase().includes(lowerKeyword) ||
        faq.answer.toLowerCase().includes(lowerKeyword) ||
        faq.category.toLowerCase().includes(lowerKeyword)
    );
  },
};
