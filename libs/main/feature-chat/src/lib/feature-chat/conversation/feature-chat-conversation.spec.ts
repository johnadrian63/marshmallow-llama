import { ComponentFixture, TestBed } from "@angular/core/testing";
import { FeatureChatConversation } from "./feature-chat-conversation";

describe("FeatureChatConversation", () => {
    let component: FeatureChatConversation;
    let fixture: ComponentFixture<FeatureChatConversation>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [FeatureChatConversation],
        }).compileComponents();

        fixture = TestBed.createComponent(FeatureChatConversation);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
