import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { BookOpen, Users, Star, Shield, HelpCircle } from "lucide-react"

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
            <HelpCircle className="h-8 w-8 text-blue-600" />
            Help Center
          </h1>
          <p className="text-gray-600">Find answers to common questions and learn how to use Book Review Journal</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Help Cards */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-blue-600" />
                  Getting Started
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Create your account</li>
                  <li>• Write your first review</li>
                  <li>• Explore book recommendations</li>
                  <li>• Connect with other readers</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-600" />
                  Review Guidelines
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Be honest and constructive</li>
                  <li>• Avoid spoilers</li>
                  <li>• Rate fairly (1-5 stars)</li>
                  <li>• Write detailed reviews</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-green-600" />
                  Community Standards
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Respect other reviewers</li>
                  <li>• No spam or self-promotion</li>
                  <li>• Keep discussions civil</li>
                  <li>• Report inappropriate content</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* FAQ Section */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
                <CardDescription>Find answers to the most common questions</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>How do I write a book review?</AccordionTrigger>
                    <AccordionContent>
                      To write a book review, go to your dashboard and click "Add Review". Fill in the book title,
                      author, genre, rating (1-5 stars), and write your detailed review. Your review will be submitted
                      for moderation and will appear once approved by our admin team.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-2">
                    <AccordionTrigger>Why is my review pending approval?</AccordionTrigger>
                    <AccordionContent>
                      All reviews go through a moderation process to ensure quality and adherence to our community
                      guidelines. This helps maintain a high standard of content for all users. Most reviews are
                      approved within 24-48 hours.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-3">
                    <AccordionTrigger>Can I edit my review after submitting?</AccordionTrigger>
                    <AccordionContent>
                      Currently, you cannot edit reviews after submission. However, you can delete your review and
                      submit a new one. We're working on adding an edit feature in future updates.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-4">
                    <AccordionTrigger>How do I search for specific books?</AccordionTrigger>
                    <AccordionContent>
                      Use the search filters on your dashboard to find books by author, genre, or minimum rating. You
                      can combine multiple filters to narrow down your search results.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-5">
                    <AccordionTrigger>What should I include in my review?</AccordionTrigger>
                    <AccordionContent>
                      A good review should include your overall impression of the book, what you liked or disliked, the
                      writing style, characters, plot, and who you'd recommend it to. Avoid major spoilers and be
                      constructive in your criticism.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-6">
                    <AccordionTrigger>How do I become an admin?</AccordionTrigger>
                    <AccordionContent>
                      Admin accounts are created by invitation only and require a special registration key. If you're
                      interested in helping moderate the community, please contact us through our support channels.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-7">
                    <AccordionTrigger>Can I delete my account?</AccordionTrigger>
                    <AccordionContent>
                      Yes, you can request account deletion by contacting our support team. Please note that this action
                      is irreversible and will remove all your reviews and data from the platform.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-8">
                    <AccordionTrigger>Why was my review rejected?</AccordionTrigger>
                    <AccordionContent>
                      Reviews may be rejected for various reasons including: containing spoilers, inappropriate
                      language, spam content, or not following our community guidelines. You'll receive an email
                      notification explaining the reason and can submit a revised version.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Contact Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Still Need Help?</CardTitle>
            <CardDescription>Can't find what you're looking for? Get in touch with our support team</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HelpCircle className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Email Support</h3>
                <p className="text-gray-600 text-sm">support@bookreviewjournal.com</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">Community Forum</h3>
                <p className="text-gray-600 text-sm">Connect with other users</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-semibold mb-2">Documentation</h3>
                <p className="text-gray-600 text-sm">Detailed guides and tutorials</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  )
}
