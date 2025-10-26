$(document).ready(function() {

  if ($("#serviceSearch").length) {
    console.log("Service search initialized");
    $("#serviceSearch").on('keyup', function() {
      const searchTerm = $(this).val().toLowerCase();
      console.log("Searching for:", searchTerm);
      console.log("Found cards:", $('.service-card').length);

      if (searchTerm === '') {
        $('.service-card').show();
      } else {
        $('.service-card').each(function() {
          const title = $(this).attr('data-title');
          const desc = $(this).attr('data-desc');

          if (title && desc && (title.includes(searchTerm) || desc.includes(searchTerm))) {
            $(this).show();
          } else {
            $(this).hide();
          }
        });
      }
    });
  }

  if ($("#reviewSearch").length) {
    const reviewData = [
      { name: "Ivan Petrov", review: "The gym is great! The atmosphere motivates, trainers are professional." },
      { name: "Aliya Sadykova", review: "I really like the black-red style of the club. The workouts are effective." },
      { name: "Maksim Ivanov", review: "I've been training for 6 months already. Results are impressive, thanks to the coaches!" },
      { name: "Zhanar Zhaksylikova", review: "Very convenient to have different memberships. Prices are affordable." },
      { name: "Dmitry Smirnov", review: "Modern equipment and clean gym. Highly recommend!" },
      { name: "Asem Kaldybaeva", review: "I love group classes! Energy for the whole day." }
    ];

    const suggestions = [];
    reviewData.forEach(item => {
      suggestions.push(item.name);
      const words = item.review.toLowerCase().split(' ').filter(word => word.length > 4);
      suggestions.push(...words);
    });

    const uniqueSuggestions = [...new Set(suggestions)].sort();

    $("#reviewSearch").on('input', function() {
      const searchTerm = $(this).val().toLowerCase();
      const suggestionsContainer = $("#suggestions");

      if (searchTerm.length < 2) {
        suggestionsContainer.hide().empty();
        return;
      }

      const filteredSuggestions = uniqueSuggestions.filter(suggestion =>
        suggestion.toLowerCase().includes(searchTerm)
      ).slice(0, 5);

      if (filteredSuggestions.length > 0) {
        suggestionsContainer.empty();
        filteredSuggestions.forEach(suggestion => {
          const suggestionItem = $('<div class="suggestion-item"></div>')
            .text(suggestion)
            .on('click', function() {
              $("#reviewSearch").val(suggestion);
              suggestionsContainer.hide();
            });
          suggestionsContainer.append(suggestionItem);
        });
        suggestionsContainer.show();
      } else {
        suggestionsContainer.hide();
      }
    });

    $(document).on('click', function(e) {
      if (!$(e.target).closest('#reviewSearch, #suggestions').length) {
        $("#suggestions").hide();
      }
    });

    $("#reviewSearch").on('keyup', function() {
      const searchTerm = $(this).val().toLowerCase();

      if (searchTerm === '') {
        $('.review').show();
        return;
      }

      $('.review').each(function() {
        const reviewText = $(this).text().toLowerCase();
        if (reviewText.includes(searchTerm)) {
          $(this).show();
        } else {
          $(this).hide();
        }
      });
    });
  }

  if ($("#highlightSearch").length) {
    let originalContent = {};

    function storeOriginalContent() {
      $('.faq-question, .faq-answer, h1, h2, h3, h4, h5, p').each(function() {
        const element = $(this);
        if (!element.attr('id')) {
          element.attr('id', 'content-' + Math.random().toString(36).substr(2, 9));
        }
        originalContent[element.attr('id')] = element.html();
      });
    }

    function removeHighlights() {
      $('.search-highlight').each(function() {
        $(this).replaceWith($(this).text());
      });
    }

    function highlightSearch(searchTerm) {
      if (searchTerm.length < 2) {
        removeHighlights();
        return;
      }

      removeHighlights();

      const regex = new RegExp(`(${searchTerm})`, 'gi');

      $('.faq-question, .faq-answer').each(function() {
        const element = $(this);
        const originalText = originalContent[element.attr('id')];

        if (originalText && regex.test(originalText)) {
          const highlightedText = originalText.replace(regex, '<span class="search-highlight">$1</span>');
          element.html(highlightedText);
        }
      });

      $('h1, h2, h3, h4, h5, p').not('.faq-question, .faq-answer').each(function() {
        const element = $(this);
        const originalText = originalContent[element.attr('id')];

        if (originalText && regex.test(originalText)) {
          const highlightedText = originalText.replace(regex, '<span class="search-highlight">$1</span>');
          element.html(highlightedText);
        }
      });
    }

    storeOriginalContent();

    $("#highlightSearch").on('input', function() {
      const searchTerm = $(this).val();
      highlightSearch(searchTerm);
    });

    $("#highlightSearch").on('blur', function() {
      if ($(this).val() === '') {
        removeHighlights();
      }
    });
  }

});
