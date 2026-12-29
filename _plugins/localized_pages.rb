# frozen_string_literal: true

module Jekyll
  # Keep the original permalink for English. Both versions render the same
  # source, but each has its own URL, metadata and language at build time.
  class LocalizedPages < Generator
    priority :high

    def generate(site)
      site.pages.select { |page| page.data["bilingual"] }.each do |page|
        english = page.url
        chinese = "/zh#{english}"
        page.data.merge!(
          "lang" => "en", "locale" => "en", "lang_prefix" => "",
          "english_url" => english, "chinese_url" => chinese
        )

        translated = PageWithoutAFile.new(site, site.source, chinese.delete_prefix("/"), "index#{page.ext}")
        translated.content = page.content.dup
        translated.data = page.data.merge(
          "lang" => "zh-Hans", "locale" => "zh", "lang_prefix" => "/zh",
          "permalink" => chinese, "nav" => false,
          "title" => page.data.fetch("title_zh"),
          "description" => page.data.fetch("description_zh")
        )
        site.pages << translated
      end
    end
  end
end
