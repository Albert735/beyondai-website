import * as migration_20260421_234835_rename_eventsLanding_to_pageHero from './20260421_234835_rename_eventsLanding_to_pageHero';
import * as migration_20260620_154019_event_images_and_partner_categories from './20260620_154019_event_images_and_partner_categories';
import * as migration_20260621_235225_remove_hero_fallback_image from './20260621_235225_remove_hero_fallback_image';
import * as migration_20260630_131427_add_sponsorship_tiers_and_contact_email from './20260630_131427_add_sponsorship_tiers_and_contact_email';
import * as migration_20260630_192047_add_event_hosts from './20260630_192047_add_event_hosts';
import * as migration_20260630_192546_add_author_name_to_posts from './20260630_192546_add_author_name_to_posts';
import * as migration_20260713_152338_statement_section_collage from './20260713_152338_statement_section_collage';
import * as migration_20260713_161533_programs_grid_showcase from './20260713_161533_programs_grid_showcase';
import * as migration_20260713_192243_remove_programs_grid_item_link from './20260713_192243_remove_programs_grid_item_link';
import * as migration_20260723_140619_hero_carousel_slides from './20260723_140619_hero_carousel_slides';
import * as migration_20260723_194627_hero_slide_heading_accent from './20260723_194627_hero_slide_heading_accent';
import * as migration_20260917_205000_add_people_collection from './20260917_205000_add_people_collection';
import * as migration_20260917_212436_add_user_roles from './20260917_212436_add_user_roles';
import * as migration_20260918_103036_remove_form_builder_and_template_heroes from './20260918_103036_remove_form_builder_and_template_heroes';
import * as migration_20261201_151018_payload_3_94_upgrade from './20261201_151018_payload_3_94_upgrade';
import * as migration_20261202_065634_remove_theme_colors_and_nested_categories from './20261202_065634_remove_theme_colors_and_nested_categories';

export const migrations = [
  {
    up: migration_20260421_234835_rename_eventsLanding_to_pageHero.up,
    down: migration_20260421_234835_rename_eventsLanding_to_pageHero.down,
    name: '20260421_234835_rename_eventsLanding_to_pageHero',
  },
  {
    up: migration_20260620_154019_event_images_and_partner_categories.up,
    down: migration_20260620_154019_event_images_and_partner_categories.down,
    name: '20260620_154019_event_images_and_partner_categories',
  },
  {
    up: migration_20260621_235225_remove_hero_fallback_image.up,
    down: migration_20260621_235225_remove_hero_fallback_image.down,
    name: '20260621_235225_remove_hero_fallback_image',
  },
  {
    up: migration_20260630_131427_add_sponsorship_tiers_and_contact_email.up,
    down: migration_20260630_131427_add_sponsorship_tiers_and_contact_email.down,
    name: '20260630_131427_add_sponsorship_tiers_and_contact_email',
  },
  {
    up: migration_20260630_192047_add_event_hosts.up,
    down: migration_20260630_192047_add_event_hosts.down,
    name: '20260630_192047_add_event_hosts',
  },
  {
    up: migration_20260630_192546_add_author_name_to_posts.up,
    down: migration_20260630_192546_add_author_name_to_posts.down,
    name: '20260630_192546_add_author_name_to_posts',
  },
  {
    up: migration_20260713_152338_statement_section_collage.up,
    down: migration_20260713_152338_statement_section_collage.down,
    name: '20260713_152338_statement_section_collage',
  },
  {
    up: migration_20260713_161533_programs_grid_showcase.up,
    down: migration_20260713_161533_programs_grid_showcase.down,
    name: '20260713_161533_programs_grid_showcase',
  },
  {
    up: migration_20260713_192243_remove_programs_grid_item_link.up,
    down: migration_20260713_192243_remove_programs_grid_item_link.down,
    name: '20260713_192243_remove_programs_grid_item_link',
  },
  {
    up: migration_20260723_140619_hero_carousel_slides.up,
    down: migration_20260723_140619_hero_carousel_slides.down,
    name: '20260723_140619_hero_carousel_slides',
  },
  {
    up: migration_20260723_194627_hero_slide_heading_accent.up,
    down: migration_20260723_194627_hero_slide_heading_accent.down,
    name: '20260723_194627_hero_slide_heading_accent',
  },
  {
    up: migration_20260917_205000_add_people_collection.up,
    down: migration_20260917_205000_add_people_collection.down,
    name: '20260917_205000_add_people_collection',
  },
  {
    up: migration_20260917_212436_add_user_roles.up,
    down: migration_20260917_212436_add_user_roles.down,
    name: '20260917_212436_add_user_roles',
  },
  {
    up: migration_20260918_103036_remove_form_builder_and_template_heroes.up,
    down: migration_20260918_103036_remove_form_builder_and_template_heroes.down,
    name: '20260918_103036_remove_form_builder_and_template_heroes',
  },
  {
    up: migration_20261201_151018_payload_3_94_upgrade.up,
    down: migration_20261201_151018_payload_3_94_upgrade.down,
    name: '20261201_151018_payload_3_94_upgrade',
  },
  {
    up: migration_20261202_065634_remove_theme_colors_and_nested_categories.up,
    down: migration_20261202_065634_remove_theme_colors_and_nested_categories.down,
    name: '20261202_065634_remove_theme_colors_and_nested_categories'
  },
];
