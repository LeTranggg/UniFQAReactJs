function FAQList({ faqs }) {
  return (
    <div id="faq-list">
      <h2>Top 3 FAQs</h2>
      {faqs.length === 0 ? (
        <p>No FAQs found.</p>
      ) : (
        faqs.slice(0, 3).map((faq, index) => (
          <div key={index} className="faq">
            <strong>{faq.question}</strong>
            <p>{faq.answer}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default FAQList;
