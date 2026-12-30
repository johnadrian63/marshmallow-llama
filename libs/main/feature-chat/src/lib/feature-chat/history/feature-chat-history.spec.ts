import { ComponentFixture, TestBed } from "@angular/core/testing";
import { FeatureChatHistory } from "./feature-chat-history";

describe("FeatureChatList", () => {
    let component: FeatureChatHistory;
    let fixture: ComponentFixture<FeatureChatHistory>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [FeatureChatHistory],
        }).compileComponents();

        fixture = TestBed.createComponent(FeatureChatHistory);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
