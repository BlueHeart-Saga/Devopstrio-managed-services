"use client";

import React, { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import Swal from "sweetalert2";
import { insightsApi as api } from "@/lib/insightsApi";
import { X, Check } from "lucide-react";
import "./CategoryPopup.css";

interface CategoryPopupProps {
  email: string;
  closePopup: () => void;
}

const DEFAULT_SECTIONS = [
  {
    name: "Insights & Knowledge",
    slug: "insights-knowledge",
    categories: [
      { name: "Blogs", slug: "blogs" },
      { name: "Case Studies", slug: "case-studies" },
      { name: "White Paper", slug: "white-paper" },
      { name: "Newsletters", slug: "newsletters" },
      { name: "Podcasts", slug: "podcasts" },
      { name: "Offerings", slug: "our-offerings" },
    ],
  },
  {
    name: "News & Events",
    slug: "news-events",
    categories: [
      { name: "Industry Events", slug: "industry-events" },
      { name: "Awards & Milestones", slug: "awards-milestones" },
    ],
  },
  {
    name: "Success Stories",
    slug: "success-stories",
    categories: [
      { name: "Client Transformations", slug: "client-transformations" },
      { name: "Impact Metrics", slug: "impact-metrics" },
    ],
  },
  {
    name: "Life at Devopstrio MSP",
    slug: "life-at",
    categories: [
      { name: "Team Culture", slug: "team-culture" },
      { name: "Celebrations", slug: "celebrations" },
    ],
  },
];

const CategoryPopup: React.FC<CategoryPopupProps> = ({ email, closePopup }) => {
  const [sections, setSections] = useState<any[]>(DEFAULT_SECTIONS);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  const showAlert = (message: string, type: any) => {
    Swal.fire({
      icon: type,
      title: type === "error" ? "Oops..." : "Alert!",
      text: message,
      confirmButtonColor: "#ce2453",
      background: "#0a0a0a",
      color: "#fff",
      didOpen: () => {
        const container = Swal.getContainer();
        if (container) container.style.zIndex = "100000";
      },
    }).then(() => {
      closePopup();
    });
  };

  const loadSections = useCallback(async () => {
    try {
      setDataLoading(true);

      // 1. Get user preferences if existing
      let existingCategories: string[] = [];
      try {
        const prefs = await api.getSubscriberPreferences(email);
        existingCategories = prefs?.categories || [];
      } catch {
        // Non-fatal, new subscriber
      }

      // 2. Load sections from API or fallback
      let sectionsData: any[] = [];
      try {
        const data = await api.getSections();
        if (data) {
          sectionsData = data.sections || data;
        }
      } catch {
        // Fallback
      }

      if (!sectionsData || sectionsData.length === 0) {
        sectionsData = DEFAULT_SECTIONS;
      }

      const sectionsWithCategories = await Promise.all(
        sectionsData.map(async (section: any) => {
          let cats: any[] = [];
          try {
            const categoriesRes = await api.getCategories(section.slug);
            cats = Array.isArray(categoriesRes)
              ? categoriesRes
              : categoriesRes?.categories || [];
          } catch (e) {
            console.warn("Failed fetching categories for", section.slug, e);
          }

          if (!cats || cats.length === 0) {
            const fallback = DEFAULT_SECTIONS.find(
              (d) => d.slug === section.slug || d.name.toLowerCase() === section.name.toLowerCase()
            );
            cats = fallback?.categories || [];
          }

          return {
            ...section,
            categories: cats,
          };
        })
      );

      setSections(sectionsWithCategories);
      setSelectedCategories(
        existingCategories.map((c: any) => (typeof c === "string" ? c.toLowerCase().trim() : c?.slug || ""))
      );
    } catch (err) {
      console.error("Error loading categories", err);
      setSections(DEFAULT_SECTIONS);
    } finally {
      setDataLoading(false);
    }
  }, [email]);

  useEffect(() => {
    setMounted(true);
    loadSections();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [loadSections]);

  const toggleCategory = (slug: string) => {
    const normalized = slug.toLowerCase().trim();
    setSelectedCategories((prev) => {
      if (prev.includes(normalized)) {
        return prev.filter((c) => c !== normalized);
      }
      return [...prev, normalized];
    });
  };

  const submitSubscription = async () => {
    if (!email || !email.includes("@") || !email.includes(".")) {
      Swal.fire({
        icon: "error",
        title: "Invalid Email",
        text: "Please provide a valid email address.",
        confirmButtonColor: "#ce2453",
        background: "#000000ff",
        color: "#fff",
        didOpen: () => {
          const container = Swal.getContainer();
          if (container) container.style.zIndex = "100000";
        },
      });
      return;
    }

    if (selectedCategories.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "Wait!",
        text: "Please select at least one category to tailor your feed.",
        confirmButtonColor: "#ce2453",
        background: "#0a0a0a",
        color: "#fff",
        didOpen: () => {
          const container = Swal.getContainer();
          if (container) container.style.zIndex = "100000";
        },
      });
      return;
    }

    try {
      setLoading(true);

      await api.subscribe(email, [], selectedCategories);

      Swal.fire({
        icon: "success",
        title: "Subscription Successful!",
        text: `Thank you. ${email} is now subscribed to the Devopstrio newsletter.`,
        confirmButtonText: "Done",
        confirmButtonColor: "#ce2453",
        background: "#0a0a0a",
        color: "#fff",
        didOpen: () => {
          const container = Swal.getContainer();
          if (container) container.style.zIndex = "100000";
        },
      }).then(() => closePopup()); // stays until the visitor dismisses it
    } catch (err: any) {
      const errorMsg = err.message || "Subscription failed. Please try again.";
      showAlert(errorMsg, "error");
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) return null;

  return createPortal(
    <div className="cat-popup-overlay" onClick={closePopup}>
      <div className="cat-popup-box" onClick={(e) => e.stopPropagation()}>
        <button className="cat-popup-close" onClick={closePopup} aria-label="Close">
          <X size={18} />
        </button>

        <div className="cat-popup-header">
          <span className="cat-popup-badge">Preferences</span>
          <h3>Personalize Your Feed</h3>
          <p>
            Select the topics you&apos;re most interested in to receive tailored
            engineering and cloud insights.
          </p>
        </div>

        <div className="cat-popup-content">
          {dataLoading ? (
            <div className="cat-popup-loader">
              <div className="cat-spinner"></div>
              <span>Curating sections...</span>
            </div>
          ) : (
            sections.map((section, sIdx) => (
              <div
                key={section.slug || sIdx}
                className="cat-popup-section"
                style={{ "--delay": sIdx * 0.1 + "s" } as React.CSSProperties}
              >
                <h4>{section.name}</h4>
                <div className="cat-popup-grid">
                  {(section.categories || []).map((cat: any) => {
                    const normalized = cat.slug.toLowerCase().trim();
                    const isSelected = selectedCategories.includes(normalized);
                    return (
                      <label
                        key={cat.slug}
                        className={`cat-popup-item ${isSelected ? "active" : ""}`}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleCategory(cat.slug)}
                        />
                        <div className="cat-checkbox-custom">
                          {isSelected && <Check size={14} />}
                        </div>
                        <span className="cat-cat-name">{cat.name}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cat-popup-actions">
          <button className="cat-btn-cancel" onClick={closePopup}>
            Maybe Later
          </button>
          <button
            className="cat-btn-submit"
            onClick={submitSubscription}
            disabled={loading || dataLoading}
          >
            {loading ? "Joining..." : "Save Preferences"}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default CategoryPopup;
