import { useState, useEffect } from "react";

function useFAQFilter(initialFaqs, keyword) {
  const [filteredFaqs, setFilteredFaqs] = useState([]);

  useEffect(() => {
    if (!keyword) {
      // If no keyword, return empty list
      setFilteredFaqs([]);
      return;
    }

    const lowerCaseKeyword = keyword.toLowerCase();
    const allHaveKeyword = initialFaqs.every((faq) =>
      faq.question.toLowerCase().includes(lowerCaseKeyword)
    );

    if (allHaveKeyword) {
      // If keyword is in all questions, return the entire list
      setFilteredFaqs([...initialFaqs]);
    } else {
      // Filter FAQs where keyword matches the question
      const matchedFaqs = initialFaqs.filter((faq) =>
        faq.question.toLowerCase().includes(lowerCaseKeyword)
      );
      setFilteredFaqs(matchedFaqs.length > 0 ? matchedFaqs : []);
    }
  }, [keyword, initialFaqs]);

  return filteredFaqs;
}

export default useFAQFilter;
