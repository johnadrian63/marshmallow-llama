import { ComponentFixture, TestBed } from "@angular/core/testing";
import { FeatureChatMessages } from "./feature-chat-messages";

describe("FeatureChatMessages", () => {
    let component: FeatureChatMessages;
    let fixture: ComponentFixture<FeatureChatMessages>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [FeatureChatMessages],
        }).compileComponents();

        fixture = TestBed.createComponent(FeatureChatMessages);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
