/* BrewLab interactions — jQuery 3.7.1. */
(function ($) {
  "use strict";

  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[character];
    });
  }

  function formatTime(seconds) {
    return (
      String(Math.floor(seconds / 60)).padStart(2, "0") +
      ":" +
      String(seconds % 60).padStart(2, "0")
    );
  }

  /* ------------------------------------------------------------------------
     Shared chrome: science note, navigation, back-to-top
     ------------------------------------------------------------------------ */
  function initChrome() {
    if (window.coffeeData && coffeeData.tips && coffeeData.tips.length) {
      var tip =
        coffeeData.tips[Math.floor(Math.random() * coffeeData.tips.length)];
      $("#coffeeFactBar").html(
        '<span><i class="bi bi-lightbulb" aria-hidden="true"></i> ' +
          escapeHtml(tip) +
          "</span>" +
          '<button type="button" id="dismissTipBtn" aria-label="Dismiss coffee science tip"><i class="bi bi-x-lg" aria-hidden="true"></i></button>',
      );
    }

    $("#coffeeFactBar").on("click", "#dismissTipBtn", function () {
      if (reduceMotion) {
        $("#coffeeFactBar").hide();
      } else {
        $("#coffeeFactBar").slideUp(220);
      }
    });

    var $top = $(
      '<button id="backToTopBtn" class="back-to-top" type="button" aria-label="Back to top"><i class="bi bi-arrow-up" aria-hidden="true"></i></button>',
    ).appendTo("body");
    var $navbar = $(".site-navbar");

    function onScroll() {
      var position = $(window).scrollTop();
      $navbar.toggleClass("is-scrolled", position > 8);
      if (position > 420) {
        if (!$top.is(":visible")) {
          $top.stop(true, true).fadeIn(reduceMotion ? 0 : 180);
        }
      } else if ($top.is(":visible")) {
        $top.stop(true, true).fadeOut(reduceMotion ? 0 : 180);
      }
    }

    $(window).on("scroll", onScroll);
    onScroll();

    $top.on("click", function () {
      if (reduceMotion) {
        window.scrollTo(0, 0);
      } else {
        $("html, body").animate({ scrollTop: 0 }, 500);
      }
    });

    // Close the mobile menu after choosing a destination.
    $("#mainNav .nav-link, #mainNav .btn").on("click", function () {
      var menu = document.getElementById("mainNav");
      if (menu && menu.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Home: metrics, calculator, pour timer, featured lots
     ------------------------------------------------------------------------ */
  function initHome() {
    var hasData = window.coffeeData && coffeeData.beans;

    $(".metric-number").each(function () {
      var $counter = $(this);
      var target = Number($counter.data("count")) || 0;
      if (reduceMotion) {
        $counter.text(target);
        return;
      }
      $({ count: 0 }).animate(
        { count: target },
        {
          duration: 850,
          easing: "swing",
          step: function () {
            $counter.text(Math.floor(this.count));
          },
          complete: function () {
            $counter.text(target);
          },
        },
      );
    });

    if (hasData) {
      coffeeData.beans.forEach(function (bean) {
        $("#beanPresetSelect").append(
          $("<option>")
            .val(bean.id)
            .text(bean.short + " · " + bean.ratio + " · " + bean.temp + "°C"),
        );
      });

      $("#featuredBeans").html(
        coffeeData.beans
          .slice(0, 3)
          .map(function (bean) {
            return (
              '<article class="col-md-4 bean-teaser" data-bean-id="' +
              escapeHtml(bean.id) +
              '">' +
              '<figure class="bean-media">' +
              '<img src="images/' +
              escapeHtml(bean.image) +
              '" alt="' +
              escapeHtml(bean.imageAlt) +
              '" loading="lazy" decoding="async">' +
              '<figcaption class="media-cue">' +
              escapeHtml(bean.visualCue) +
              "</figcaption>" +
              "</figure>" +
              '<div class="teaser-body">' +
              '<p class="eyebrow">' +
              escapeHtml(
                bean.country.toUpperCase() + " · " + bean.process.toUpperCase(),
              ) +
              "</p>" +
              "<h3>" +
              escapeHtml(bean.short) +
              "</h3>" +
              "<p>" +
              escapeHtml(bean.highlight) +
              "</p>" +
              '<a class="teaser-link" href="beans.html">Open lot notes <i class="bi bi-arrow-up-right" aria-hidden="true"></i></a>' +
              "</div>" +
              "</article>"
            );
          })
          .join(""),
      );
    }

    var liveTimer = null;
    var brewHasRendered = false;

    function updateBrew() {
      var dose = Number($("#coffeeDoseInput").val()) || 15;
      var ratio = Number($("#brewRatioInput").val()) || 16;
      var temp = Number($("#brewTempInput").val()) || 93;
      var total = Math.round(dose * ratio);
      var bloom = Math.round(dose * 3);

      $("#doseReadout, #doseOutput").text(dose + " g");
      $("#ratioReadout").text("1:" + ratio.toFixed(1));
      $("#tempReadout").text(temp + "°C");
      $("#waterTotal").text(total);
      $("#bloomWater").text(bloom + " ml");
      $("#targetTemp").text(temp + "°C");
      $("#grindGuide").text(
        temp >= 93
          ? "Medium-fine · sea salt"
          : temp >= 90
            ? "Medium-fine · table salt"
            : "Medium · fine sand",
      );

      $("#pourSchedule").html(
        '<li data-stage="bloom" class="active"><span>00:00–00:44</span><div><strong>Bloom</strong><small>' +
          bloom +
          " ml · wet all grounds</small></div></li>" +
          '<li data-stage="main"><span>00:45–01:29</span><div><strong>Main pour</strong><small>To ' +
          Math.round(total * 0.75) +
          " ml · slow spirals</small></div></li>" +
          '<li data-stage="drawdown"><span>01:30–02:45</span><div><strong>Drawdown</strong><small>To ' +
          total +
          " ml · gentle center pour</small></div></li>",
      );

      // Transparent dial-in heuristic: longer ratios favor clarity; shorter ratios favor body.
      var clarity = Math.max(
        10,
        Math.min(90, Math.round(50 + (ratio - 15.25) * 10 + (temp - 90) * 1.5)),
      );
      var body = 100 - clarity;
      var zone =
        clarity >= 68
          ? "Tea-Like Floral Clarity"
          : body >= 68
            ? "Round, Syrupy Body"
            : "Balanced Extraction Zone";

      $("#clarityBar")
        .css("width", clarity + "%")
        .closest(".progress")
        .attr("aria-valuenow", clarity);
      $("#bodyBar")
        .css("width", body + "%")
        .closest(".progress")
        .attr("aria-valuenow", body);
      $("#clarityValue").text(clarity + "%");
      $("#bodyValue").text(body + "%");
      $("#balanceZone").text(zone);

      $(".preset-btn").removeClass("active").attr("aria-pressed", "false");
      $('.preset-btn[data-dose="' + dose + '"]')
        .addClass("active")
        .attr("aria-pressed", "true");

      if (brewHasRendered) {
        $("#brewStatus").text(
          total +
            " milliliters total water, " +
            bloom +
            " milliliters for the bloom, target " +
            temp +
            " degrees.",
        );
        $(".brew-output").addClass("is-live");
        window.clearTimeout(liveTimer);
        liveTimer = window.setTimeout(function () {
          $(".brew-output").removeClass("is-live");
        }, 520);
      }

      brewHasRendered = true;
    }

    $("#coffeeDoseInput, #brewRatioInput, #brewTempInput").on(
      "input change",
      updateBrew,
    );

    $("#beanPresetSelect").on("change", function () {
      if (!hasData) {
        return;
      }
      var selectedId = $(this).val();
      var bean = coffeeData.beans.find(function (item) {
        return item.id === selectedId;
      });
      if (!bean) {
        return;
      }
      $("#brewRatioInput").val(
        Math.max(13, Math.min(17.5, Math.round(bean.ratioValue * 2) / 2)),
      );
      $("#brewTempInput").val(Math.max(85, Math.min(96, bean.temp)));
      updateBrew();
    });

    $(".preset-btn").on("click", function () {
      $("#coffeeDoseInput").val($(this).data("dose"));
      updateBrew();
    });

    updateBrew();

    // Stopwatch: one interval at a time; pause preserves elapsed seconds.
    var brewElapsed = 0;
    var brewInterval = null;

    function paintTimer() {
      var dose = Number($("#coffeeDoseInput").val()) || 15;
      var total = Math.round(dose * (Number($("#brewRatioInput").val()) || 16));
      var bloom = Math.round(dose * 3);
      var stage =
        brewElapsed < 45 ? "bloom" : brewElapsed < 90 ? "main" : "drawdown";
      var cue =
        stage === "bloom"
          ? "Bloom: pour " + bloom + " ml and saturate all grounds."
          : stage === "main"
            ? "Main pour: use slow circles to reach " +
              Math.round(total * 0.75) +
              " ml total."
            : "Drawdown: finish gently at " + total + " ml; let the bed drain.";

      $("#brewTimerDisplay").text(formatTime(brewElapsed));
      if ($("#brewTimerCue").text() !== cue) {
        $("#brewTimerCue").text(cue);
      }
      $("#pourSchedule li")
        .removeClass("active")
        .filter('[data-stage="' + stage + '"]')
        .addClass("active");

      if (brewElapsed >= 165) {
        window.clearInterval(brewInterval);
        brewInterval = null;
        $("#brewTimerStart").prop("disabled", true).text("Complete");
        $("#brewTimerPause").prop("disabled", true);
        $("#brewTimerCue").text(
          "Brew complete. Taste, note the result, and adjust one variable next time.",
        );
      }
    }

    $("#brewTimerStart").on("click", function () {
      if (brewInterval !== null || brewElapsed >= 165) {
        return;
      }
      $(this).prop("disabled", true);
      $("#brewTimerPause").prop("disabled", false);
      brewInterval = window.setInterval(function () {
        brewElapsed += 1;
        paintTimer();
      }, 1000);
    });

    $("#brewTimerPause").on("click", function () {
      if (brewInterval === null) {
        return;
      }
      window.clearInterval(brewInterval);
      brewInterval = null;
      $("#brewTimerStart").prop("disabled", false).text("Resume");
      $(this).prop("disabled", true);
    });

    $("#brewTimerReset").on("click", function () {
      if (brewInterval !== null) {
        window.clearInterval(brewInterval);
      }
      brewInterval = null;
      brewElapsed = 0;
      $("#brewTimerStart").prop("disabled", false).text("Start");
      $("#brewTimerPause").prop("disabled", true);
      paintTimer();
    });
  }

  /* ------------------------------------------------------------------------
     Bean library: filters, search, roast logs, tasting flight
     ------------------------------------------------------------------------ */
  function initBeans() {
    if (!window.coffeeData || !coffeeData.beans) {
      return;
    }

    var activeProcess = "all";
    var saved = [];

    function beanMedia(bean) {
      return (
        '<figure class="bean-media">' +
        '<img src="images/' +
        escapeHtml(bean.image) +
        '" alt="' +
        escapeHtml(bean.imageAlt) +
        '" loading="lazy" decoding="async">' +
        '<figcaption class="media-cue">' +
        escapeHtml(bean.visualCue) +
        "</figcaption>" +
        "</figure>"
      );
    }

    function renderBeans() {
      var query = $.trim(
        String($("#beanSearchInput").val() || ""),
      ).toLowerCase();
      var matches = coffeeData.beans.filter(function (bean) {
        var processMatch =
          activeProcess === "all" || bean.process === activeProcess;
        var searchable = [
          bean.name,
          bean.country,
          bean.varietal,
          bean.farm,
          bean.process,
          bean.roast,
          bean.visualCue,
          bean.highlight,
          bean.description,
        ]
          .concat(bean.notes)
          .join(" ")
          .toLowerCase();
        return processMatch && searchable.indexOf(query) !== -1;
      });

      $("#beanCatalogGrid").empty();

      matches.forEach(function (bean) {
        var notes = bean.notes
          .map(function (note) {
            return '<span class="note-pill">' + escapeHtml(note) + "</span>";
          })
          .join("");

        var card =
          '<article class="bean-card" data-bean-id="' +
          escapeHtml(bean.id) +
          '">' +
          beanMedia(bean) +
          '<div class="bean-card-body">' +
          '<div class="badge-row">' +
          '<span class="badge process-' +
          escapeHtml(bean.process.toLowerCase()) +
          '">' +
          escapeHtml(bean.process) +
          "</span>" +
          '<span class="badge badge-roast">' +
          escapeHtml(bean.roast) +
          " roast</span>" +
          "</div>" +
          '<p class="eyebrow">' +
          escapeHtml(bean.country) +
          " · " +
          bean.elevation.toLocaleString() +
          " MASL</p>" +
          "<h2>" +
          escapeHtml(bean.name) +
          "</h2>" +
          '<p class="farm-line">' +
          escapeHtml(bean.farm) +
          " <span>·</span> " +
          escapeHtml(bean.varietal) +
          "</p>" +
          '<p class="bean-highlight"><i class="bi bi-stars" aria-hidden="true"></i> ' +
          escapeHtml(bean.highlight) +
          "</p>" +
          '<div class="note-pills">' +
          notes +
          "</div>" +
          '<div class="taste-meters">' +
          '<div><span>Acidity</span><div class="progress" role="progressbar" aria-label="Acidity" aria-valuenow="' +
          bean.acidity +
          '" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar acidity-bar" style="width:' +
          bean.acidity +
          '%"></div></div></div>' +
          '<div><span>Body</span><div class="progress" role="progressbar" aria-label="Body" aria-valuenow="' +
          bean.body +
          '" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar body-bar" style="width:' +
          bean.body +
          '%"></div></div></div>' +
          "</div>" +
          '<div class="bean-recipe"><span>START HERE</span><strong>' +
          bean.ratio +
          " <i>·</i> " +
          bean.temp +
          "°C</strong></div>" +
          '<p class="bean-description">' +
          escapeHtml(bean.description) +
          "</p>" +
          '<div class="bean-card-actions">' +
          '<button type="button" class="btn btn-outline-brand btn-sm roast-log-trigger" data-roast-log="' +
          escapeHtml(bean.id) +
          '">View roast log</button>' +
          '<button type="button" class="btn btn-outline-brand btn-sm save-bean" data-save="' +
          escapeHtml(bean.id) +
          '"><i class="bi bi-bookmark-plus" aria-hidden="true"></i> Save to tasting flight</button>' +
          "</div>" +
          "</div>" +
          "</article>";

        $("#beanCatalogGrid").append(card);
      });

      $("#noBeansFound").prop("hidden", matches.length !== 0);
      var status =
        matches.length === 1 ? "1 lot shown." : matches.length + " lots shown.";
      if ($("#catalogStatus").text() !== status) {
        $("#catalogStatus").text(status);
      }
      syncSaveState();
    }

    function renderComparison() {
      $("#originComparisonBody").html(
        coffeeData.beans
          .map(function (bean) {
            return (
              '<tr><th scope="row">' +
              escapeHtml(bean.short) +
              "<small>" +
              escapeHtml(bean.country) +
              "</small></th>" +
              '<td class="spec-mono">' +
              bean.elevation.toLocaleString() +
              "</td>" +
              "<td>" +
              escapeHtml(bean.process) +
              "</td>" +
              "<td>" +
              bean.notes.slice(0, 2).map(escapeHtml).join(", ") +
              "</td>" +
              '<td class="spec-mono">' +
              bean.ratio +
              " · " +
              bean.temp +
              "°C</td>" +
              '<td class="spec-mono">' +
              escapeHtml(bean.grindMicrons) +
              "</td></tr>"
            );
          })
          .join(""),
      );
    }

    function announce(message) {
      $("#flightLive").text("");
      window.setTimeout(function () {
        $("#flightLive").text(message);
      }, 30);
    }

    function renderFlight() {
      $("#savedCount").text(saved.length + " saved");

      if (!saved.length) {
        $("#tastingFlightItems").html(
          '<p class="flight-empty">Save a lot below to start building a tasting flight.</p>',
        );
        return;
      }

      $("#tastingFlightItems").html(
        saved
          .map(function (id) {
            var bean = coffeeData.beans.find(function (item) {
              return item.id === id;
            });
            if (!bean) {
              return "";
            }
            return (
              '<div class="flight-chip"><span><strong>' +
              escapeHtml(bean.short) +
              "</strong><small>" +
              escapeHtml(bean.country) +
              " · " +
              bean.ratio +
              "</small></span>" +
              '<button type="button" class="remove-flight" data-remove="' +
              escapeHtml(bean.id) +
              '" aria-label="Remove ' +
              escapeHtml(bean.short) +
              ' from tasting flight"><i class="bi bi-x" aria-hidden="true"></i></button></div>'
            );
          })
          .join(""),
      );
    }

    function syncSaveState() {
      $(".save-bean").each(function () {
        var $button = $(this);
        var id = String($button.data("save"));
        var bean = coffeeData.beans.find(function (item) {
          return item.id === id;
        });
        var label = bean ? bean.short : "this lot";
        var isSaved = saved.indexOf(id) !== -1;
        $button
          .toggleClass("saved", isSaved)
          .attr("aria-pressed", isSaved ? "true" : "false")
          .attr(
            "aria-label",
            (isSaved ? "Remove " : "Save ") +
              label +
              (isSaved ? " from" : " to") +
              " the tasting flight",
          )
          .html(
            isSaved
              ? '<i class="bi bi-check2" aria-hidden="true"></i> In tasting flight'
              : '<i class="bi bi-bookmark-plus" aria-hidden="true"></i> Save to tasting flight',
          );
      });
    }

    $(".filter-btn").on("click", function () {
      activeProcess = String($(this).data("process"));
      $(".filter-btn").removeClass("active").attr("aria-pressed", "false");
      $(this).addClass("active").attr("aria-pressed", "true");
      renderBeans();
    });

    $("#beanSearchInput").on("input search", renderBeans);

    $("#beanCatalogGrid").on("click", ".roast-log-trigger", function () {
      var id = $(this).data("roast-log");
      var bean = coffeeData.beans.find(function (item) {
        return item.id === id;
      });
      if (!bean) {
        return;
      }

      $("#roastLogModalLabel").text(bean.name + " · Roast log");
      $("#roastLogBody").html(
        '<div class="roast-log-grid">' +
          "<div><span>Harvest window</span><strong>" +
          escapeHtml(bean.harvest) +
          "</strong></div>" +
          "<div><span>Development time ratio</span><strong>" +
          escapeHtml(bean.dtr) +
          "</strong></div>" +
          "<div><span>Suggested grind</span><strong>" +
          escapeHtml(bean.grindMicrons) +
          "</strong></div>" +
          "<div><span>Brew temperature</span><strong>" +
          bean.temp +
          "°C</strong></div>" +
          "</div>" +
          '<p class="eyebrow mt-4">ROASTER’S CUPPING NOTE</p>' +
          '<p class="roast-cupping-note">' +
          escapeHtml(bean.cuppingNote) +
          "</p>" +
          '<p class="form-hint">Lot metadata and tasting note are illustrative editorial content for this course project.</p>',
      );

      bootstrap.Modal.getOrCreateInstance(
        document.getElementById("roastLogModal"),
      ).show();
    });

    $("#beanCatalogGrid").on("click", ".save-bean", function () {
      var id = String($(this).data("save"));
      var bean = coffeeData.beans.find(function (item) {
        return item.id === id;
      });
      var label = bean ? bean.short : "Lot";

      if (saved.indexOf(id) !== -1) {
        saved = saved.filter(function (item) {
          return item !== id;
        });
        announce(
          label +
            " removed from your tasting flight. " +
            saved.length +
            " saved.",
        );
      } else {
        saved.push(id);
        announce(
          label + " added to your tasting flight. " + saved.length + " saved.",
        );
      }

      renderFlight();
      syncSaveState();
    });

    $("#tastingFlightItems").on("click", ".remove-flight", function () {
      var id = String($(this).data("remove"));
      var bean = coffeeData.beans.find(function (item) {
        return item.id === id;
      });
      saved = saved.filter(function (item) {
        return item !== id;
      });
      renderFlight();
      syncSaveState();
      announce(
        (bean ? bean.short : "Lot") +
          " removed from your tasting flight. " +
          saved.length +
          " saved.",
      );
    });

    $("#clearFlightBtn").on("click", function () {
      saved = [];
      renderFlight();
      syncSaveState();
      announce("Tasting flight cleared.");
    });

    $("#flightToggle").on("click", function () {
      var expanded = $(this).attr("aria-expanded") === "true";
      $(this).attr("aria-expanded", String(!expanded));
      if (reduceMotion) {
        $("#tastingFlightPanel").toggle(!expanded);
      } else {
        $("#tastingFlightPanel")
          .stop(true, true)
          [expanded ? "slideUp" : "slideDown"](180);
      }
    });

    renderComparison();
    renderBeans();
    renderFlight();
  }

  /* ------------------------------------------------------------------------
     Guide: timeline, character counter, inquiry form
     ------------------------------------------------------------------------ */
  function initGuide() {
    var timelineTips = [
      "Start with an even, gentle pour. The filter should sit flush against the brewer wall.",
      "Use about three times the coffee dose for bloom water. Saturate every dry patch, then wait.",
      "Pour in slow circles from the center outward, keeping the stream off the filter paper.",
      "A gentle swirl levels the bed. Let it drain naturally; target roughly 2:30–3:00 total.",
    ];

    $(".timeline-step").on("click", function () {
      var index = $(".timeline-step").index(this);
      $(".timeline-step").removeClass("active").attr("aria-pressed", "false");
      $(this).addClass("active").attr("aria-pressed", "true");
      $("#timelineTip")
        .hide()
        .text(timelineTips[index])
        .fadeIn(reduceMotion ? 0 : 220);
    });

    $("#specialNotes").on("input", function () {
      $("#notesCount").text($(this).val().length);
    });

    // Do not offer dates in the past.
    var now = new Date();
    var today =
      now.getFullYear() +
      "-" +
      String(now.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(now.getDate()).padStart(2, "0");
    $("#preferredDate").attr("min", today);

    $("#cuppingForm").on("submit", function (event) {
      event.preventDefault();

      var name = $.trim(String($("#guestName").val()));
      var email = $.trim(String($("#guestEmail").val()));
      var session = String($("#sessionType").val());
      var date = String($("#preferredDate").val());
      var dateIsValid = date.length > 0 && date >= today;
      var checks = [
        {
          element: $("#guestName"),
          valid: name.length > 0,
          message: "Enter your full name.",
        },
        {
          element: $("#guestEmail"),
          valid: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
          message: "Enter a valid email address.",
        },
        {
          element: $("#sessionType"),
          valid: session.length > 0,
          message: "Choose a session type.",
        },
        {
          element: $("#preferredDate"),
          valid: dateIsValid,
          message: "Choose today or a future date.",
        },
      ];

      var firstInvalid = null;
      var messages = [];

      checks.forEach(function (check) {
        check.element
          .toggleClass("is-invalid", !check.valid)
          .attr("aria-invalid", check.valid ? "false" : "true");
        if (!check.valid) {
          messages.push(check.message);
          if (!firstInvalid) {
            firstInvalid = check.element;
          }
        }
      });

      if (firstInvalid) {
        $("#bookingSuccessAlert").prop("hidden", true);
        $("#bookingSummary").prop("hidden", true);
        var $error = $("#bookingErrorAlert")
          .text("Please check the highlighted fields. " + messages.join(" "))
          .prop("hidden", false);
        if (!reduceMotion) {
          $error.hide().fadeIn(180);
        }
        firstInvalid.trigger("focus");
        return;
      }

      var flavors = $('input[name="flavor"]:checked')
        .map(function () {
          return this.value;
        })
        .get();
      var flavorText = flavors.length
        ? flavors.join(", ")
        : "Open to suggestions";
      var $success = $("#bookingSuccessAlert")
        .html(
          "<strong>Thanks, " +
            escapeHtml(name) +
            ".</strong> Your inquiry is ready. This course demo does not transmit it to BrewLab.",
        )
        .prop("hidden", false);
      var $summary = $("#bookingSummary")
        .html(
          '<p class="eyebrow">INQUIRY SUMMARY</p>' +
            "<strong>" +
            escapeHtml(session) +
            "</strong>" +
            "<p>" +
            escapeHtml(date) +
            " · " +
            escapeHtml(email) +
            "</p>" +
            "<p>Flavor direction: " +
            escapeHtml(flavorText) +
            "</p>",
        )
        .prop("hidden", false);

      $("#bookingErrorAlert").prop("hidden", true);
      if (!reduceMotion) {
        $success.hide().fadeIn(200);
        $summary.hide().fadeIn(200);
      }
      $success.trigger("focus");
    });

    $("#cuppingForm input, #cuppingForm select, #cuppingForm textarea").on(
      "input change",
      function () {
        $(this).removeClass("is-invalid").attr("aria-invalid", "false");
      },
    );
  }

  /* ------------------------------------------------------------------------
     Bootstrap the page
     ------------------------------------------------------------------------ */
  $(function () {
    initChrome();
    var page = $("body").data("page");
    if (page === "home") {
      initHome();
    }
    if (page === "beans") {
      initBeans();
    }
    if (page === "guide") {
      initGuide();
    }
  });
})(jQuery);
