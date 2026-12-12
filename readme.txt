=== MTDEV Humans TXT ===
Contributors: martatorre
Tags: humans.txt, website credits, author, team, credits
Requires at least: 5.9
Tested up to: 7.2
Requires PHP: 8.1
Stable tag: 1.1.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Create and manage your humans.txt file, credit your website team and add multiple social profiles directly from WordPress.

== Description ==

Every website has people behind it. MTDEV Humans TXT gives developers, designers, content creators and other contributors a place to be credited.

Create and manage your humans.txt file directly from the WordPress dashboard, without editing server files or writing code.

Add team members using a simple visual builder, include multiple social profiles and edit the resulting plain text whenever you need to.

The plugin serves your humans.txt file virtually, without creating physical files on your server.

= Features =

* Visual team member builder.
* Multiple social profiles per team member.
* Editable humans.txt content.
* TEAM, THANKS and SITE sections.
* Virtual humans.txt file served as plain text.
* Optional rel="author" link in the document head.
* WordPress Multisite support with independent content for each site.
* Responsive settings interface with keyboard navigation.
* No external requests, tracking or third-party dependencies.
* Translation ready.

Learn more about the humans.txt initiative:
https://humanstxt.org

= Open source =

Source code and contributions:
https://github.com/martatorredev/mtdev-humans-txt

Developed by Marta Torre:
https://martatorre.dev

== Installation ==

1. Install MTDEV Humans TXT from the WordPress plugin directory.
2. Activate the plugin.
3. Go to Settings > Humans.txt.
4. Add team members or edit the content manually.
5. Save your changes.
6. Visit your website's /humans.txt URL.

== Frequently Asked Questions ==

= What is humans.txt? =

It is a plain text file used to acknowledge the people who contributed to building a website.

= Can I add multiple team members? =

Yes. Use the team member builder to add as many contributors as you need.

= Can I add multiple social profiles? =

Yes. Each team member can have multiple social profiles, regardless of the platform.

= Can I edit the file manually? =

Yes. The visual builder complements the plain text editor. You remain in control of the entire file.

= Does it create a physical file? =

No. The content is stored in the WordPress database and served virtually through rewrite rules.

= Does it support WordPress Multisite? =

Yes. Each site can manage its own humans.txt content and settings.

= Why does my humans.txt URL return a 404? =

Make sure your site uses pretty permalinks. Go to Settings > Permalinks and save your settings to regenerate the rewrite rules.

= Can I disable the author link? =

Yes. You can enable or disable it from Settings > Humans.txt.

= Does the plugin collect personal data? =

The plugin does not track visitors or send information to external services. Any information you add to humans.txt is publicly accessible.

Only publish personal information that you have permission to share.

= What happens when I uninstall the plugin? =

The plugin removes its stored settings and humans.txt content, including settings stored across multisite installations.

== Screenshots ==

1. Visual team member builder with multiple social profiles.
2. Team members added to the editable humans.txt content.
3. Public humans.txt file showing team credits and website information.

== Changelog ==

= 1.1.0 =
* Added a visual team member builder.
* Added support for multiple social profiles.
* Improved responsive layout and keyboard navigation.
* Fixed canonical redirects affecting the humans.txt endpoint.
* Fixed rewrite rules during multisite network activation and deactivation.
* Improved uninstall cleanup for networks with more than 100 sites.
* Improved content sanitization.
* Tested with WordPress 7.2.

= 1.0.0 =
* Initial release.
