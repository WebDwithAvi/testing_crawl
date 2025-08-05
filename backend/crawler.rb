require 'nokogiri'
require 'open-uri'
require 'time'

url = ARGV[0] || "https://example.com"
iterations = ARGV[1] ? ARGV[1].to_i : 1

start = Time.now

iterations.times do
  html = URI.open(url)
  doc = Nokogiri::HTML(html)
  h1_tags = doc.css('h1').map(&:text)
  h2_tags = doc.css('h2').map(&:text)
end

duration = Time.now - start
puts "Ruby finished #{iterations} iterations on #{url} in #{duration.round(2)} seconds"
