import { ComponentFixture, TestBed } from "@angular/core/testing";
import { FeatureChatSidebar } from "./feature-chat-sidebar";

describe("FeatureChatList", () => {
    let component: FeatureChatSidebar;
    let fixture: ComponentFixture<FeatureChatSidebar>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [FeatureChatSidebar],
        }).compileComponents();

        fixture = TestBed.createComponent(FeatureChatSidebar);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
