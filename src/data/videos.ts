import createFirst from '../assets/screens/create-your-first-bot/bot-created.png';
import addIntent from '../assets/screens/add-an-intent/training-phrase.png';
import storySaved from '../assets/screens/connect-story/saved.png';
import botReply from '../assets/screens/train-and-test/bot-reply.png';
import fullPoster from '../assets/screens/api-action/poster.png';

import p_prompt_action from '../assets/screens/prompt-action/03b-prompt-form-empty.png';
import p_api_action from '../assets/screens/api-action/05e-story-editor-intent-action.png';
import p_callback_action from '../assets/screens/callback-action/05b-intent-callback_intent.png';
import p_razorpay_action from '../assets/screens/razorpay-action/04b-phrase-razorpay_action.png';
import p_email_action from '../assets/screens/email-action/03e-email-form-filled.png';
import p_pyscript_action from '../assets/screens/pyscript-action/05a-story-template-pyscript_action_story.png';
import p_integration_token from '../assets/screens/integration-token/04a-copy-it.png';
import p_deploy from '../assets/screens/deploy/03a-widget-dialog.png';
import p_manage_members from '../assets/screens/manage-members/02a-members-page.png';
import p_stories_and_responses from '../assets/screens/stories-and-responses/08g-story-canvas-menu_story.png';
import p_forms_and_slots from '../assets/screens/forms-and-slots/05b-intent-register.png';
import p_training_data from '../assets/screens/training-data/03a-file-types.png';
import p_collection_upload from '../assets/screens/collection-upload/03c-upload-filled.png';
import p_action_logs from '../assets/screens/action-logs/02b-chat-reply.png';
import p_analytics_pipeline from '../assets/screens/analytics-pipeline/03c-email-saved.png';
import p_bot_analytics from '../assets/screens/bot-analytics/03d-widget-top-intents.png';
import p_train_bot from '../assets/screens/train-bot/05b-story-intent-hours_story.png';
import p_lifecycle from '../assets/screens/lifecycle/05b-story-confirm.png';
import p_chat_history from '../assets/screens/chat-history/03a-chat-history-row.png';
import p_logs_download from '../assets/screens/logs-download/03a-download-window.png';
import p_bot_feedback from '../assets/screens/bot-feedback/02b-chat-reply.png';
import p_chat_testing from '../assets/screens/chat-testing/03a-chat-window.png';
import p_reset_slot_action from '../assets/screens/reset-slot-action/03a-actions-tab.png';
import p_store_page_action from '../assets/screens/store-page-action/02b-components-page.png';
import p_google_action from '../assets/screens/google-action/02b-components-page.png';
import p_two_stage_fallback_action from '../assets/screens/two-stage-fallback-action/02a-menu-expanded.png';
import p_voice_action from '../assets/screens/voice-action/03a-actions-tab.png';
import p_live_agent_action from '../assets/screens/live-agent-action/02a-menu-expanded.png';
import p_simple_agent_action from '../assets/screens/simple-agent-action/02b-components-page.png';
import p_database_action from '../assets/screens/database-action/02b-components-page.png';
import p_schedule_action from '../assets/screens/schedule-action/03c-pyscript-filled.png';
import p_parallel_action from '../assets/screens/parallel-action/03b-group-selected.png';

import p2_callback_create from '../assets/screens/callback-action/04a-action-name.png';
import p2_callback_connect from '../assets/screens/callback-action/06a-story-template-callback_test.png';
import p2_razorpay_connect from '../assets/screens/razorpay-action/04a-intent-razorpay_action.png';
import p2_email_connect from '../assets/screens/email-action/04a-intent-email_action.png';
import p2_prompt_contexts from '../assets/screens/prompt-action/03b-prompt-form-empty.png';
import p2_pyscript_connect from '../assets/screens/pyscript-action/04a-intent-pyscript_action.png';
import p2_text_and_buttons from '../assets/screens/stories-and-responses/04a-text-editor.png';
import p2_link_and_image from '../assets/screens/stories-and-responses/06a-link-dialog.png';
import p2_rule_stories from '../assets/screens/stories-and-responses/08a-story-template-veg_story.png';
import p2_train_test_responses from '../assets/screens/stories-and-responses/09a-train-confirm.png';
import p2_form_create from '../assets/screens/forms-and-slots/04a-forms-list.png';
import p2_form_prepare from '../assets/screens/forms-and-slots/05a-components-page.png';
import p2_form_use from '../assets/screens/forms-and-slots/06a-story-template.png';
import p2_analytics_callback_schedule from '../assets/screens/analytics-pipeline/04a-callback-actions-list.png';
import p2_analytics_widgets from '../assets/screens/bot-analytics/03c-widget-fallback.png';
import p2_delete_feature from '../assets/screens/lifecycle/05a-story-card.png';
import p2_retrain_confirm from '../assets/screens/lifecycle/07a-train-confirm.png';
import p2_run_training from '../assets/screens/train-bot/06a-train-confirm.png';
import p2_train_test_before_delete from '../assets/screens/lifecycle/03a-train-confirm.png';
import p_file_upload_chat from '../assets/screens/file-upload-chat/02a-chat-window.png';
import p_broadcast_notification from '../assets/screens/broadcast-notification/02a-broadcast-page.png';
import p_broadcast_collection from '../assets/screens/broadcast-collection/02a-collection.png';
import p_broadcast_media from '../assets/screens/broadcast-media/02a-broadcast-page.png';

// One entry per video. `article` is the doc id of the guide the video belongs to.
export const videos = [
  { id: 'build-your-first-bot', article: 'getting-started/create-your-first-bot', category: 'getting-started', title: 'Build your first bot, start to finish', length: '1:47',
    description: 'Create a bot, add an intent, add an API action, connect them in a story, train and chat. The whole path in under two minutes.', poster: fullPoster },
  { id: 'create-your-first-bot', article: 'getting-started/create-your-first-bot', category: 'getting-started', title: 'Create your first bot', length: '0:13',
    description: 'Select Create Chatbot, name the bot, save it and open it.', poster: createFirst },
  { id: 'add-an-intent', article: 'getting-started/add-an-intent', category: 'getting-started', title: 'Add an intent and a training phrase', length: '0:09',
    description: 'Add the intent api_action and give it one training phrase.', poster: addIntent },
  { id: 'connect-intent-to-action', article: 'conversation-design/connect-intent-to-action', category: 'conversation-design', title: 'Connect an intent to an action in a story', length: '0:45',
    description: 'Create a rule story, add the intent and the action, and save it.', poster: storySaved },
  { id: 'train-and-test', article: 'test-and-train/train-and-test-your-bot', category: 'test-and-train', title: 'Train your bot and test it in chat', length: '0:29',
    description: 'Start training, wait for Done, then send a message in the chat window.', poster: botReply },
  { id: 'prompt-action', article: 'actions/add-a-prompt-action', category: 'actions', title: "Add a prompt action", length: '0:47',
    description: "Create a prompt action that sends the user's question to a large language model and returns its answer.", poster: p_prompt_action },
  { id: 'api-action', article: 'actions/api-action', category: 'actions', title: "Add an API action", length: '2:03',
    description: "An API action calls a web address during a chat and sends a value from the JSON response back to the user.", poster: p_api_action },
  { id: 'callback-action', article: 'actions/create-a-callback', category: 'actions', title: "Create a callback script", length: '1:56',
    description: "A callback is a script that a callback action runs. Create the script first, then use it in an action.", poster: p_callback_action },
  { id: 'razorpay-action', article: 'actions/create-a-razorpay-action', category: 'actions', title: "Create a Razorpay action", length: '1:22',
    description: "A Razorpay action creates a payment link for a customer from inside a chat.", poster: p_razorpay_action },
  { id: 'email-action', article: 'actions/email-action', category: 'actions', title: "Create an email action", length: '0:29',
    description: "An email action sends an email through your SMTP server when the story reaches it, then can reply in the chat.", poster: p_email_action },
  { id: 'pyscript-action', article: 'actions/pyscript-action', category: 'actions', title: "Create a Pyscript action", length: '1:16',
    description: "A Pyscript action runs a short Python script when the bot reaches that step and can send the result to the user.", poster: p_pyscript_action },
  { id: 'integration-token', article: 'channels-and-deployment/create-an-integration-token', category: 'channels-and-deployment', title: "Create and revoke an integration token", length: '0:37',
    description: "Create a token that lets an outside system call your bot, then revoke it when you no longer need it.", poster: p_integration_token },
  { id: 'deploy', article: 'channels-and-deployment/deploy-the-chat-widget', category: 'channels-and-deployment', title: "Deploy the chat widget on a web page", length: '0:32',
    description: "Generate the chat widget code in kAIron and add it to a web page so visitors can talk to your bot.", poster: p_deploy },
  { id: 'manage-members', article: 'channels-and-deployment/manage-members', category: 'channels-and-deployment', title: "Invite a member to your bot", length: '0:30',
    description: "Invite a colleague to your bot by email and choose what they are allowed to do.", poster: p_manage_members },
  { id: 'stories-and-responses', article: 'conversation-design/create-intents-for-responses', category: 'conversation-design', title: "Create intents for your responses", length: '1:33',
    description: "Learn how intents, utterances and stories fit together, then create the four intents used in the response types guides.", poster: p_stories_and_responses },
  { id: 'forms-and-slots', article: 'conversation-design/slots', category: 'conversation-design', title: "Create slots to store answers", length: '1:03',
    description: "A slot stores one value from the user, such as a name or an age.", poster: p_forms_and_slots },
  { id: 'training-data', article: 'knowledge-and-ai/training-data-and-model', category: 'knowledge-and-ai', title: "Upload training data and download the model", length: '1:03',
    description: "Download the training files of your bot, upload a training ZIP, and download the trained model.", poster: p_training_data },
  { id: 'collection-upload', article: 'knowledge-and-ai/upload-a-collection', category: 'knowledge-and-ai', title: "Upload a custom collection", length: '1:03',
    description: "Upload a CSV file as a named collection, so your bot can read its records.", poster: p_collection_upload },
  { id: 'action-logs', article: 'monitor/action-logs', category: 'monitor', title: "Read the action logs", length: '0:37',
    description: "See every action your bot ran, with its name, the user message, the time and the status.", poster: p_action_logs },
  { id: 'analytics-pipeline', article: 'monitor/analytics-pipeline-email-action', category: 'monitor', title: "Create an email action for an analytics pipeline", length: '1:12',
    description: "Create an email action that an analytics pipeline can run when a callback finishes.", poster: p_analytics_pipeline },
  { id: 'bot-analytics', article: 'monitor/bot-analytics', category: 'monitor', title: "Read the Bot Analytics dashboard", length: '0:44',
    description: "Open the Bot Analytics dashboard and read the first widgets, from conversations to user metrics.", poster: p_bot_analytics },
  { id: 'train-bot', article: 'test-and-train/build-a-bot-you-can-train', category: 'test-and-train', title: "Build a small bot you can train", length: '1:41',
    description: "Create one intent, one response and one story, so the bot has something to learn before you train it.", poster: p_train_bot },
  { id: 'lifecycle', article: 'test-and-train/build-a-feature-to-delete', category: 'test-and-train', title: "Build a small feature to test the delete flow", length: '2:46',
    description: "Create an intent, a response and a story so you can train the bot, delete the parts and see the bot forget them.", poster: p_lifecycle },
  { id: 'chat-history', article: 'monitor/chat-history', category: 'monitor', title: "Read and download your chat history", length: '0:35',
    description: "Review every message your bot received, see the intent it matched, and download the history as a CSV file.", poster: p_chat_history },
  { id: 'logs-download', article: 'monitor/download-logs', category: 'monitor', title: "Download logs", length: '0:37',
    description: "Export one type of log for a chosen period, for example to share action runs with your team.", poster: p_logs_download },
  { id: 'bot-feedback', article: 'test-and-train/rate-bot-replies', category: 'test-and-train', title: "Rate a bot reply", length: '0:31',
    description: "Mark a reply with a thumbs-up or thumbs-down in the chat window and add a comment.", poster: p_bot_feedback },
  { id: 'chat-testing', article: 'test-and-train/test-in-the-chat-window', category: 'test-and-train', title: "Test every story in the chat window", length: '0:29',
    description: "Send one question per story and check that each reply matches the response you set up.", poster: p_chat_testing },
  { id: 'reset-slot-action', article: 'actions/reset-slot-action', category: 'actions', title: "Add a Reset Slot action to your chatbot", length: '0:49',
    description: "A Reset Slot action changes the value of one or more slots when the bot reaches that step in a story.", poster: p_reset_slot_action },
  { id: 'store-page-action', article: 'actions/store-page-action', category: 'actions', title: "Add a Store Page action to your chatbot", length: '0:42',
    description: "A Store Page action stores a page name for a sender when the bot reaches that step in a story.", poster: p_store_page_action },
  { id: 'google-action', article: 'actions/google-action', category: 'actions', title: "Add a Google Search action to your chatbot", length: '0:41',
    description: "A Google Search action searches the web with a Google search engine when the bot reaches that step in a story.", poster: p_google_action },
  { id: 'two-stage-fallback-action', article: 'actions/two-stage-fallback-action', category: 'actions', title: "Set up the Two Stage Fallback action", length: '0:39',
    description: "The Two Stage Fallback action asks the user to confirm what they meant when the bot is not sure which intent matches.", poster: p_two_stage_fallback_action },
  { id: 'voice-action', article: 'actions/voice-action', category: 'actions', title: "Add a Voice action to your chatbot", length: '0:53',
    description: "A Voice action places a phone call through a telephony provider when the bot reaches that step in a story.", poster: p_voice_action },
  { id: 'live-agent-action', article: 'actions/live-agent-action', category: 'actions', title: "Set up the Live Agent action", length: '0:38',
    description: "The Live Agent action hands the conversation to a human agent and sets the messages the bot sends around the handover.", poster: p_live_agent_action },
  { id: 'simple-agent-action', article: 'actions/simple-agent-action', category: 'actions', title: "Add a Simple Agent action to your chatbot", length: '0:42',
    description: "A Simple Agent action hands a step of the conversation to one of the agents you have created for the bot.", poster: p_simple_agent_action },
  { id: 'database-action', article: 'actions/database-action', category: 'actions', title: "Add a Database action to your chatbot", length: '0:54',
    description: "A Database action looks up data in a FAQ table of type Payload and replies with a text you set.", poster: p_database_action },
  { id: 'schedule-action', article: 'actions/schedule-action', category: 'actions', title: "Add a Schedule action to your chatbot", length: '0:54',
    description: "A Schedule action runs another action at a time you set.", poster: p_schedule_action },
  { id: 'parallel-action', article: 'actions/parallel-action', category: 'actions', title: "Add a Parallel action to your chatbot", length: '1:18',
    description: "A Parallel action runs several actions at the same time when the bot reaches that step in a story.", poster: p_parallel_action },
  { id: 'callback-create', article: 'actions/create-a-callback-action', category: 'actions', title: "Create the callback action and an intent", length: '0:42',
    description: "Create the callback action that runs your callback, then add the intent that will start it.", poster: p2_callback_create },
  { id: 'callback-connect', article: 'actions/connect-and-test-callback-action', category: 'actions', title: "Connect the callback action to a story and test it", length: '0:33',
    description: "Link the intent to the callback action in a story, train the bot and test it in the chat window.", poster: p2_callback_connect },
  { id: 'razorpay-connect', article: 'actions/connect-and-test-razorpay-action', category: 'actions', title: "Connect the Razorpay action to a story and test it", length: '0:40',
    description: "Add an intent, link it to the Razorpay action in a story, train the bot and test the payment link in the chat window.", poster: p2_razorpay_connect },
  { id: 'email-connect', article: 'actions/email-action-connect', category: 'actions', title: "Connect the email action to a story", length: '0:10',
    description: "Create an intent and a story so the bot runs your email action when the user asks for it.", poster: p2_email_connect },
  { id: 'prompt-contexts', article: 'actions/prompt-action-contexts-and-options', category: 'actions', title: "Add contexts and save the prompt action", length: '0:12',
    description: "Give the LLM facts to answer from, check the advanced options, and save the prompt action.", poster: p2_prompt_contexts },
  { id: 'pyscript-connect', article: 'actions/pyscript-action-connect-and-test', category: 'actions', title: "Connect, train and test the Pyscript action", length: '0:41',
    description: "Create an intent and a story for your Pyscript action, train the bot and test it in the chat window.", poster: p2_pyscript_connect },
  { id: 'text-and-buttons', article: 'conversation-design/text-and-button-responses', category: 'conversation-design', title: "Create text and button responses", length: '0:12',
    description: "Create a plain text response and a response with two buttons.", poster: p2_text_and_buttons },
  { id: 'link-and-image', article: 'conversation-design/link-and-image-responses', category: 'conversation-design', title: "Create link and image responses", length: '0:14',
    description: "Create a response that shows a link and a response that shows an image with a caption.", poster: p2_link_and_image },
  { id: 'rule-stories', article: 'conversation-design/connect-responses-with-rule-stories', category: 'conversation-design', title: "Connect responses with rule stories", length: '0:26',
    description: "Create one rule story for each intent so the bot sends the matching response.", poster: p2_rule_stories },
  { id: 'train-test-responses', article: 'conversation-design/train-and-test-responses', category: 'conversation-design', title: "Train and test your responses", length: '0:11',
    description: "Train the bot, then test the text, buttons and link responses in the chat window with slash commands.", poster: p2_train_test_responses },
  { id: 'form-create', article: 'conversation-design/forms', category: 'conversation-design', title: "Create a form that asks questions", length: '0:17',
    description: "A form asks for several slots one by one and stores each answer.", poster: p2_form_create },
  { id: 'form-prepare', article: 'conversation-design/prepare-intent-and-response-for-a-form', category: 'conversation-design', title: "Create an intent and a final response for a form", length: '0:08',
    description: "Add an intent that starts the form and a response that uses the slot values.", poster: p2_form_prepare },
  { id: 'form-use', article: 'conversation-design/use-a-form-in-a-story', category: 'conversation-design', title: "Use a form in a story", length: '0:18',
    description: "Connect an intent, a form and a response in a story, then train and test the bot.", poster: p2_form_use },
  { id: 'analytics-callback-schedule', article: 'monitor/analytics-pipeline-callback-and-schedule', category: 'monitor', title: "Create a callback and an analytics pipeline", length: '0:28',
    description: "Create a callback script, then schedule it in an analytics pipeline that triggers an email action.", poster: p2_analytics_callback_schedule },
  { id: 'analytics-widgets', article: 'monitor/bot-analytics-details', category: 'monitor', title: "Read the other analytics widgets", length: '0:17',
    description: "Read the Fallback, Trend Analysis, User Inputs Not In Training Data, Chat Feedback Metrics and Intents Before Dropoff widgets.", poster: p2_analytics_widgets },
  { id: 'delete-feature', article: 'test-and-train/delete-a-feature', category: 'test-and-train', title: "Delete the story, the response and the intent", length: '0:24',
    description: "Remove a feature from the bot by deleting its story first, then its response, then its intent.", poster: p2_delete_feature },
  { id: 'retrain-confirm', article: 'test-and-train/retrain-and-confirm', category: 'test-and-train', title: "Train again and confirm the bot forgot the feature", length: '0:23',
    description: "Train the bot after the delete, then check that the old question gets the default reply and /greet still works.", poster: p2_retrain_confirm },
  { id: 'run-training', article: 'test-and-train/run-a-training', category: 'test-and-train', title: "Run a training and read its status", length: '0:22',
    description: "Start a training run from Training History, follow its status until Done, then check the answer in the chat window.", poster: p2_run_training },
  { id: 'train-test-before-delete', article: 'test-and-train/train-and-test-before-delete', category: 'test-and-train', title: "Train the bot and test the feature", length: '0:40',
    description: "Train the bot with the new feature, then ask the question in the chat window and read the answer.", poster: p2_train_test_before_delete },
  { id: 'file-upload-chat', article: 'channels-and-deployment/file-upload-chat', category: 'channels-and-deployment', title: "File upload in chat", length: '0:42',
    description: "Turn on file upload for the chat client, then send a file to your bot from the chat window.", poster: p_file_upload_chat },
  { id: 'broadcast-notification', article: 'channels-and-deployment/broadcast-notification', category: 'channels-and-deployment', title: "One-time WhatsApp broadcast", length: '0:38',
    description: "Send a template message to a list of phone numbers once, over your WhatsApp channel.", poster: p_broadcast_notification },
  { id: 'broadcast-collection', article: 'channels-and-deployment/broadcast-collection', category: 'channels-and-deployment', title: "Broadcast from a custom collection", length: '0:45',
    description: "Pick the recipients of a broadcast from the records of a custom collection, with an optional filter.", poster: p_broadcast_collection },
  { id: 'broadcast-media', article: 'channels-and-deployment/broadcast-media', category: 'channels-and-deployment', title: "Broadcast media upload", length: '0:41',
    description: "Upload images, PDF files and videos that your broadcasts send, and manage them in the Broadcast Media tab.", poster: p_broadcast_media },
] as const;

export const videoById = (id: string) => videos.find((v) => v.id === id)!;
