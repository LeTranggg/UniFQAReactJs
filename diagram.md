```mermaid
graph TD

%% Layers
subgraph UI[UI Layer - React Components]
    A1[ChatContainer]
    A2[ChatPresenter]
    A3[ChatHeader]
    A4[InputBar]
    A5[MessageList]
    A6[FAQList]
end

subgraph SERVICE[Service Layer - Business Logic]
    B1[faqService.js]
end

subgraph REPO[Repo Layer - Data Access]
    C1[faqRepo.js]
    C2[faqs.json]
end

%% Connections
A1 --> B1
B1 --> C1
C1 --> C2
A1 --> A2
A2 --> A3
A2 --> A4
A2 --> A5
A2 --> A6
